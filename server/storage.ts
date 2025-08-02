import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { eq, and, desc } from "drizzle-orm";
import type {
  User,
  InsertUser,
  Employee,
  InsertEmployee,
  PayrollRule,
  InsertPayrollRule,
  WorkSchedule,
  InsertWorkSchedule,
  SpecialRule,
  InsertSpecialRule,
  TimeEntry,
  InsertTimeEntry,
  PayrollCalculation,
  InsertPayrollCalculation,
} from "@shared/schema";
import {
  users,
  employees,
  payrollRules,
  workSchedules,
  specialRules,
  timeEntries,
  payrollCalculations,
} from "@shared/schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required");
}

// Handle different DATABASE_URL formats (Supabase, Neon, etc.)
let dbUrl = connectionString;

// If it's a Supabase HTTPS URL, we need to inform the user
if (connectionString.startsWith('https://')) {
  throw new Error(`
    Invalid DATABASE_URL format. You provided a Supabase REST API URL.
    
    Please provide the PostgreSQL connection string instead:
    1. Go to your Supabase project dashboard
    2. Click "Connect" button
    3. Select "Connection string" tab
    4. Copy the "Transaction pooler" PostgreSQL URI
    5. Replace [YOUR-PASSWORD] with your actual password
    
    The URL should start with "postgresql://" not "https://"
  `);
}

if (connectionString.startsWith('postgres://')) {
  dbUrl = connectionString.replace('postgres://', 'postgresql://');
}

console.log(`Initializing database connection...`);

const sql = neon(dbUrl);
const db = drizzle(sql);

// Importar datos de demo
import { allDemoData } from "./demo-data";

// Forzar modo demo para mostrar funcionalidades
let isDemoMode = true;

const initializeDatabase = async () => {
  try {
    const { DatabaseMigrator } = await import("./migrations/migrator");
    await DatabaseMigrator.runMigrations();
    await DatabaseMigrator.seedTestData();
    console.log("Base de datos inicializada correctamente");
    isDemoMode = false;
  } catch (error) {
    console.warn("Base de datos no disponible, activando modo demo con datos en memoria");
    isDemoMode = true;
  }
};

// Ejecutar inicialización sin bloquear la aplicación
initializeDatabase();

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Employees
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee | undefined>;
  deleteEmployee(id: string): Promise<boolean>;

  // Payroll Rules
  getPayrollRules(): Promise<PayrollRule[]>;
  getActivePayrollRules(): Promise<PayrollRule[]>;
  getPayrollRule(id: string): Promise<PayrollRule | undefined>;
  createPayrollRule(rule: InsertPayrollRule & { createdBy: string }): Promise<PayrollRule>;
  updatePayrollRule(id: string, rule: Partial<InsertPayrollRule>): Promise<PayrollRule | undefined>;
  deactivatePayrollRule(id: string): Promise<boolean>;

  // Work Schedules
  getWorkSchedules(): Promise<WorkSchedule[]>;
  getActiveWorkSchedules(): Promise<WorkSchedule[]>;
  getWorkSchedule(id: string): Promise<WorkSchedule | undefined>;
  createWorkSchedule(schedule: InsertWorkSchedule): Promise<WorkSchedule>;
  updateWorkSchedule(id: string, schedule: Partial<InsertWorkSchedule>): Promise<WorkSchedule | undefined>;
  deactivateWorkSchedule(id: string): Promise<boolean>;

  // Special Rules
  getSpecialRules(): Promise<SpecialRule[]>;
  getActiveSpecialRules(): Promise<SpecialRule[]>;
  getSpecialRule(id: string): Promise<SpecialRule | undefined>;
  createSpecialRule(rule: InsertSpecialRule): Promise<SpecialRule>;
  updateSpecialRule(id: string, rule: Partial<InsertSpecialRule>): Promise<SpecialRule | undefined>;
  deactivateSpecialRule(id: string): Promise<boolean>;

  // Time Entries
  getTimeEntries(filters?: { employeeId?: string; startDate?: string; endDate?: string }): Promise<TimeEntry[]>;
  getTimeEntry(id: string): Promise<TimeEntry | undefined>;
  createTimeEntry(entry: InsertTimeEntry): Promise<TimeEntry>;
  updateTimeEntry(id: string, entry: Partial<InsertTimeEntry>): Promise<TimeEntry | undefined>;

  // Payroll Calculations
  getPayrollCalculations(): Promise<PayrollCalculation[]>;
  getPayrollCalculation(id: string): Promise<PayrollCalculation | undefined>;
  createPayrollCalculation(calculation: InsertPayrollCalculation & { createdBy: string }): Promise<PayrollCalculation>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  // Employees
  async getEmployees(): Promise<Employee[]> {
    return await db.select().from(employees).orderBy(desc(employees.createdAt));
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const result = await db.select().from(employees).where(eq(employees.id, id));
    return result[0];
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const result = await db.insert(employees).values(employee).returning();
    return result[0];
  }

  async updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee | undefined> {
    const result = await db
      .update(employees)
      .set({ ...employee, updatedAt: new Date() })
      .where(eq(employees.id, id))
      .returning();
    return result[0];
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const result = await db.update(employees).set({ isActive: false }).where(eq(employees.id, id));
    return result.rowCount > 0;
  }

  // Payroll Rules
  async getPayrollRules(): Promise<PayrollRule[]> {
    return await db.select().from(payrollRules).orderBy(desc(payrollRules.createdAt));
  }

  async getActivePayrollRules(): Promise<PayrollRule[]> {
    return await db.select().from(payrollRules).where(eq(payrollRules.isActive, true));
  }

  async getPayrollRule(id: string): Promise<PayrollRule | undefined> {
    const result = await db.select().from(payrollRules).where(eq(payrollRules.id, id));
    return result[0];
  }

  async createPayrollRule(rule: InsertPayrollRule & { createdBy: string }): Promise<PayrollRule> {
    const result = await db.insert(payrollRules).values(rule).returning();
    return result[0];
  }

  async updatePayrollRule(id: string, rule: Partial<InsertPayrollRule>): Promise<PayrollRule | undefined> {
    const result = await db.update(payrollRules).set(rule).where(eq(payrollRules.id, id)).returning();
    return result[0];
  }

  async deactivatePayrollRule(id: string): Promise<boolean> {
    const result = await db.update(payrollRules).set({ isActive: false }).where(eq(payrollRules.id, id));
    return result.rowCount > 0;
  }

  // Work Schedules
  async getWorkSchedules(): Promise<WorkSchedule[]> {
    return await db.select().from(workSchedules).orderBy(desc(workSchedules.createdAt));
  }

  async getActiveWorkSchedules(): Promise<WorkSchedule[]> {
    return await db.select().from(workSchedules).where(eq(workSchedules.isActive, true));
  }

  async getWorkSchedule(id: string): Promise<WorkSchedule | undefined> {
    const result = await db.select().from(workSchedules).where(eq(workSchedules.id, id));
    return result[0];
  }

  async createWorkSchedule(schedule: InsertWorkSchedule): Promise<WorkSchedule> {
    const result = await db.insert(workSchedules).values(schedule).returning();
    return result[0];
  }

  async updateWorkSchedule(id: string, schedule: Partial<InsertWorkSchedule>): Promise<WorkSchedule | undefined> {
    const result = await db.update(workSchedules).set(schedule).where(eq(workSchedules.id, id)).returning();
    return result[0];
  }

  async deactivateWorkSchedule(id: string): Promise<boolean> {
    const result = await db.update(workSchedules).set({ isActive: false }).where(eq(workSchedules.id, id));
    return result.rowCount > 0;
  }

  // Special Rules
  async getSpecialRules(): Promise<SpecialRule[]> {
    return await db.select().from(specialRules).orderBy(desc(specialRules.createdAt));
  }

  async getActiveSpecialRules(): Promise<SpecialRule[]> {
    return await db.select().from(specialRules).where(eq(specialRules.isActive, true));
  }

  async getSpecialRule(id: string): Promise<SpecialRule | undefined> {
    const result = await db.select().from(specialRules).where(eq(specialRules.id, id));
    return result[0];
  }

  async createSpecialRule(rule: InsertSpecialRule): Promise<SpecialRule> {
    const result = await db.insert(specialRules).values(rule).returning();
    return result[0];
  }

  async updateSpecialRule(id: string, rule: Partial<InsertSpecialRule>): Promise<SpecialRule | undefined> {
    const result = await db.update(specialRules).set(rule).where(eq(specialRules.id, id)).returning();
    return result[0];
  }

  async deactivateSpecialRule(id: string): Promise<boolean> {
    const result = await db.update(specialRules).set({ isActive: false }).where(eq(specialRules.id, id));
    return result.rowCount > 0;
  }

  // Time Entries
  async getTimeEntries(filters?: { employeeId?: string; startDate?: string; endDate?: string }): Promise<TimeEntry[]> {
    let query = db.select().from(timeEntries);
    
    if (filters?.employeeId) {
      query = query.where(eq(timeEntries.employeeId, filters.employeeId));
    }
    
    if (filters?.startDate && filters?.endDate) {
      query = query.where(
        and(
          eq(timeEntries.date, filters.startDate), // This would need proper date range logic
        )
      );
    }
    
    return await query.orderBy(desc(timeEntries.createdAt));
  }

  async getTimeEntry(id: string): Promise<TimeEntry | undefined> {
    const result = await db.select().from(timeEntries).where(eq(timeEntries.id, id));
    return result[0];
  }

  async createTimeEntry(entry: InsertTimeEntry): Promise<TimeEntry> {
    const result = await db.insert(timeEntries).values(entry).returning();
    return result[0];
  }

  async updateTimeEntry(id: string, entry: Partial<InsertTimeEntry>): Promise<TimeEntry | undefined> {
    const result = await db.update(timeEntries).set(entry).where(eq(timeEntries.id, id)).returning();
    return result[0];
  }

  // Payroll Calculations
  async getPayrollCalculations(): Promise<PayrollCalculation[]> {
    return await db.select().from(payrollCalculations).orderBy(desc(payrollCalculations.createdAt));
  }

  async getPayrollCalculation(id: string): Promise<PayrollCalculation | undefined> {
    const result = await db.select().from(payrollCalculations).where(eq(payrollCalculations.id, id));
    return result[0];
  }

  async createPayrollCalculation(calculation: InsertPayrollCalculation & { createdBy: string }): Promise<PayrollCalculation> {
    const result = await db.insert(payrollCalculations).values(calculation).returning();
    return result[0];
  }
}

// Crear instancia de storage apropiada
const createStorage = async () => {
  // Si estamos en modo demo, usar datos precargados
  if (isDemoMode) {
    const { DemoStorage } = await import('./demo-storage');
    return new DemoStorage();
  }
  
  // Intentar usar base de datos real
  try {
    return new DatabaseStorage();
  } catch (error) {
    console.warn("Fallback a modo demo por error de base de datos");
    const { DemoStorage } = await import('./demo-storage');
    return new DemoStorage();
  }
};

// Inicializar con DemoStorage por defecto para mostrar funcionalidades
import { DemoStorage } from './demo-storage';
export let storage: any = new DemoStorage();

// Actualizar storage si es necesario
createStorage().then(newStorage => {
  storage = newStorage;
  console.log(`Sistema de almacenamiento inicializado: ${isDemoMode ? 'Demo Mode' : 'Database Mode'}`);
}).catch(() => {
  console.log("Usando Demo Mode por defecto");
  storage = new DemoStorage();
});
