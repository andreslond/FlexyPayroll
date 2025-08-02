import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, integer, timestamp, boolean, jsonb, pgSchema } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Crear el esquema ar_payrollFlex
export const payrollSchema = pgSchema("ar_payrollFlex");

export const users = payrollSchema.table("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const employees = payrollSchema.table("employees", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  position: text("position").notNull(),
  paymentType: text("payment_type").notNull(), // "hourly" | "fixed"
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  fixedSalary: decimal("fixed_salary", { precision: 10, scale: 2 }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const payrollRules = payrollSchema.table("payroll_rules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  position: text("position").notNull(),
  baseRate: decimal("base_rate", { precision: 10, scale: 2 }).notNull(),
  overtimePercentage: decimal("overtime_percentage", { precision: 5, scale: 2 }).notNull(),
  description: text("description"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  createdBy: varchar("created_by").references(() => users.id),
});

export const workSchedules = payrollSchema.table("work_schedules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  maxHours: decimal("max_hours", { precision: 4, scale: 2 }).notNull(),
  surchargePercentage: decimal("surcharge_percentage", { precision: 5, scale: 2 }).default("0").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const specialRules = payrollSchema.table("special_rules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  surchargePercentage: decimal("surcharge_percentage", { precision: 5, scale: 2 }).notNull(),
  applicableOn: jsonb("applicable_on"), // days of week, holidays, etc.
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const timeEntries = payrollSchema.table("time_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employeeId: varchar("employee_id").references(() => employees.id).notNull(),
  date: text("date").notNull(),
  entryTime: text("entry_time").notNull(),
  exitTime: text("exit_time"),
  totalHours: decimal("total_hours", { precision: 4, scale: 2 }),
  status: text("status").default("incomplete").notNull(), // "complete" | "incomplete" | "in_progress"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const payrollCalculations = payrollSchema.table("payroll_calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employeeId: varchar("employee_id").references(() => employees.id).notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  regularHours: decimal("regular_hours", { precision: 6, scale: 2 }).notNull(),
  overtimeHours: decimal("overtime_hours", { precision: 6, scale: 2 }).notNull(),
  surcharges: decimal("surcharges", { precision: 10, scale: 2 }).notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  calculationDetails: jsonb("calculation_details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  createdBy: varchar("created_by").references(() => users.id),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertEmployeeSchema = createInsertSchema(employees).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPayrollRuleSchema = createInsertSchema(payrollRules).omit({ id: true, createdAt: true, createdBy: true });
export const insertWorkScheduleSchema = createInsertSchema(workSchedules).omit({ id: true, createdAt: true });
export const insertSpecialRuleSchema = createInsertSchema(specialRules).omit({ id: true, createdAt: true });
export const insertTimeEntrySchema = createInsertSchema(timeEntries).omit({ id: true, createdAt: true });
export const insertPayrollCalculationSchema = createInsertSchema(payrollCalculations).omit({ id: true, createdAt: true, createdBy: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Employee = typeof employees.$inferSelect;
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type PayrollRule = typeof payrollRules.$inferSelect;
export type InsertPayrollRule = z.infer<typeof insertPayrollRuleSchema>;
export type WorkSchedule = typeof workSchedules.$inferSelect;
export type InsertWorkSchedule = z.infer<typeof insertWorkScheduleSchema>;
export type SpecialRule = typeof specialRules.$inferSelect;
export type InsertSpecialRule = z.infer<typeof insertSpecialRuleSchema>;
export type TimeEntry = typeof timeEntries.$inferSelect;
export type InsertTimeEntry = z.infer<typeof insertTimeEntrySchema>;
export type PayrollCalculation = typeof payrollCalculations.$inferSelect;
export type InsertPayrollCalculation = z.infer<typeof insertPayrollCalculationSchema>;

// Auth schemas
export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginRequest = z.infer<typeof loginSchema>;

// Payroll calculation request schema
export const payrollCalculationRequestSchema = z.object({
  employeeId: z.string().optional(),
  startDate: z.string(),
  endDate: z.string(),
});

export type PayrollCalculationRequest = z.infer<typeof payrollCalculationRequestSchema>;
