import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import { verifyToken, generateToken, type AuthRequest } from "./middleware/auth";
import { payrollService } from "./services/payroll";
import { logger } from "./services/logger";
import {
  loginSchema,
  insertEmployeeSchema,
  insertPayrollRuleSchema,
  insertWorkScheduleSchema,
  insertSpecialRuleSchema,
  insertTimeEntrySchema,
  payrollCalculationRequestSchema,
  type User,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      
      // En modo demo, aceptar credenciales básicas
      if (username === "admin" && password === "admin123") {
        const demoUser = {
          id: "550e8400-e29b-41d4-a716-446655440000",
          username: "admin",
          role: "admin" as const,
          password: "", // No necesario para respuesta
          createdAt: new Date()
        };
        
        const token = generateToken(demoUser);
        
        logger.info("Demo user logged in", { userId: demoUser.id, username: demoUser.username });
        
        return res.json({
          token,
          user: {
            id: demoUser.id,
            username: demoUser.username,
            role: demoUser.role,
          },
        });
      }
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials. Try admin/admin123 for demo" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials. Try admin/admin123 for demo" });
      }

      const token = generateToken(user);
      
      logger.info("User logged in", { userId: user.id, username: user.username });
      
      res.json({
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      });
    } catch (error) {
      logger.error("Login error", { error });
      res.status(400).json({ message: "Invalid request" });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, role = "admin" } = req.body;
      
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        role,
      });

      const token = generateToken(user);
      
      logger.info("User registered", { userId: user.id, username: user.username });
      
      res.status(201).json({
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      });
    } catch (error) {
      logger.error("Registration error", { error });
      res.status(400).json({ message: "Invalid request" });
    }
  });

  // Protected routes
  app.use("/api/protected", verifyToken);

  // Employee routes
  app.get("/api/employees", verifyToken, async (req: AuthRequest, res) => {
    try {
      const employees = await storage.getEmployees();
      res.json(employees);
    } catch (error) {
      logger.error("Error fetching employees", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/employees/:id", verifyToken, async (req: AuthRequest, res) => {
    try {
      const employee = await storage.getEmployee(req.params.id);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      res.json(employee);
    } catch (error) {
      logger.error("Error fetching employee", { error, employeeId: req.params.id });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/employees", verifyToken, async (req: AuthRequest, res) => {
    try {
      const employeeData = insertEmployeeSchema.parse(req.body);
      const employee = await storage.createEmployee(employeeData);
      
      logger.info("Employee created", { employeeId: employee.id, createdBy: req.user?.id });
      res.status(201).json(employee);
    } catch (error) {
      logger.error("Error creating employee", { error });
      res.status(400).json({ message: "Invalid employee data" });
    }
  });

  app.put("/api/employees/:id", verifyToken, async (req: AuthRequest, res) => {
    try {
      const employeeData = insertEmployeeSchema.partial().parse(req.body);
      const employee = await storage.updateEmployee(req.params.id, employeeData);
      
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      
      logger.info("Employee updated", { employeeId: employee.id, updatedBy: req.user?.id });
      res.json(employee);
    } catch (error) {
      logger.error("Error updating employee", { error, employeeId: req.params.id });
      res.status(400).json({ message: "Invalid employee data" });
    }
  });

  app.delete("/api/employees/:id", verifyToken, async (req: AuthRequest, res) => {
    try {
      const success = await storage.deleteEmployee(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Employee not found" });
      }
      
      logger.info("Employee deleted", { employeeId: req.params.id, deletedBy: req.user?.id });
      res.json({ message: "Employee deleted successfully" });
    } catch (error) {
      logger.error("Error deleting employee", { error, employeeId: req.params.id });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Payroll Rules routes
  app.get("/api/payroll-rules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const rules = await storage.getPayrollRules();
      res.json(rules);
    } catch (error) {
      logger.error("Error fetching payroll rules", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/payroll-rules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const ruleData = insertPayrollRuleSchema.parse(req.body);
      const rule = await storage.createPayrollRule({
        ...ruleData,
        createdBy: req.user!.id,
      });
      
      logger.info("Payroll rule created", { ruleId: rule.id, createdBy: req.user?.id });
      res.status(201).json(rule);
    } catch (error) {
      logger.error("Error creating payroll rule", { error });
      res.status(400).json({ message: "Invalid payroll rule data" });
    }
  });

  app.put("/api/payroll-rules/:id/deactivate", verifyToken, async (req: AuthRequest, res) => {
    try {
      const success = await storage.deactivatePayrollRule(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Payroll rule not found" });
      }
      
      logger.info("Payroll rule deactivated", { ruleId: req.params.id, deactivatedBy: req.user?.id });
      res.json({ message: "Payroll rule deactivated successfully" });
    } catch (error) {
      logger.error("Error deactivating payroll rule", { error, ruleId: req.params.id });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Work Schedules routes
  app.get("/api/work-schedules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const schedules = await storage.getWorkSchedules();
      res.json(schedules);
    } catch (error) {
      logger.error("Error fetching work schedules", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/work-schedules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const scheduleData = insertWorkScheduleSchema.parse(req.body);
      const schedule = await storage.createWorkSchedule(scheduleData);
      
      logger.info("Work schedule created", { scheduleId: schedule.id, createdBy: req.user?.id });
      res.status(201).json(schedule);
    } catch (error) {
      logger.error("Error creating work schedule", { error });
      res.status(400).json({ message: "Invalid work schedule data" });
    }
  });

  // Special Rules routes
  app.get("/api/special-rules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const rules = await storage.getSpecialRules();
      res.json(rules);
    } catch (error) {
      logger.error("Error fetching special rules", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/special-rules", verifyToken, async (req: AuthRequest, res) => {
    try {
      const ruleData = insertSpecialRuleSchema.parse(req.body);
      const rule = await storage.createSpecialRule(ruleData);
      
      logger.info("Special rule created", { ruleId: rule.id, createdBy: req.user?.id });
      res.status(201).json(rule);
    } catch (error) {
      logger.error("Error creating special rule", { error });
      res.status(400).json({ message: "Invalid special rule data" });
    }
  });

  // Time Entries routes
  app.get("/api/time-entries", verifyToken, async (req: AuthRequest, res) => {
    try {
      const filters = {
        employeeId: req.query.employeeId as string,
        startDate: req.query.startDate as string,
        endDate: req.query.endDate as string,
      };
      
      const timeEntries = await storage.getTimeEntries(filters);
      res.json(timeEntries);
    } catch (error) {
      logger.error("Error fetching time entries", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/time-entries", verifyToken, async (req: AuthRequest, res) => {
    try {
      const entryData = insertTimeEntrySchema.parse(req.body);
      const entry = await storage.createTimeEntry(entryData);
      
      logger.info("Time entry created", { entryId: entry.id, employeeId: entry.employeeId });
      res.status(201).json(entry);
    } catch (error) {
      logger.error("Error creating time entry", { error });
      res.status(400).json({ message: "Invalid time entry data" });
    }
  });

  // Payroll Calculation routes
  app.post("/api/payroll/calculate", verifyToken, async (req: AuthRequest, res) => {
    try {
      const request = payrollCalculationRequestSchema.parse(req.body);
      const results = await payrollService.calculatePayroll(request);
      
      logger.info("Payroll calculation completed", { 
        resultCount: results.length, 
        calculatedBy: req.user?.id,
        request 
      });
      
      res.json(results);
    } catch (error) {
      logger.error("Error calculating payroll", { error });
      res.status(500).json({ message: "Error calculating payroll" });
    }
  });

  app.get("/api/payroll/calculations", verifyToken, async (req: AuthRequest, res) => {
    try {
      const calculations = await storage.getPayrollCalculations();
      res.json(calculations);
    } catch (error) {
      logger.error("Error fetching payroll calculations", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Dashboard stats route
  app.get("/api/dashboard/stats", verifyToken, async (req: AuthRequest, res) => {
    try {
      const employees = await storage.getEmployees();
      const activeEmployees = employees.filter(emp => emp.isActive);
      
      const timeEntries = await storage.getTimeEntries();
      const totalHours = timeEntries.reduce((sum, entry) => {
        return sum + (entry.totalHours ? parseFloat(entry.totalHours) : 0);
      }, 0);
      
      const calculations = await storage.getPayrollCalculations();
      const totalPayroll = calculations.reduce((sum, calc) => {
        return sum + parseFloat(calc.totalAmount);
      }, 0);

      const stats = {
        activeEmployees: activeEmployees.length,
        hoursProcessed: Math.round(totalHours),
        totalPayroll: totalPayroll,
        apiCalls: 892, // This would be tracked separately in a real system
      };

      res.json(stats);
    } catch (error) {
      logger.error("Error fetching dashboard stats", { error });
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
