import { allDemoData } from "./demo-data";
import {
  type InsertUser,
  type SelectUser,
  type InsertEmployee, 
  type SelectEmployee,
  type InsertPayrollRule,
  type SelectPayrollRule,
  type InsertWorkSchedule,
  type SelectWorkSchedule,
  type InsertSpecialRule,
  type SelectSpecialRule,
  type InsertTimeEntry,
  type SelectTimeEntry,
  type InsertPayrollCalculation,
  type SelectPayrollCalculation
} from "@shared/schema";

// Interfaces simplificadas para demo
interface IStorage {
  createUser(user: InsertUser): Promise<SelectUser>;
  getUserByUsername(username: string): Promise<SelectUser | null>;
  createEmployee(employee: InsertEmployee): Promise<SelectEmployee>;
  getEmployees(): Promise<SelectEmployee[]>;
  getEmployeeById(id: string): Promise<SelectEmployee | null>;
  updateEmployee(id: string, updates: Partial<InsertEmployee>): Promise<SelectEmployee | null>;
  deleteEmployee(id: string): Promise<boolean>;
  createPayrollRule(rule: InsertPayrollRule): Promise<SelectPayrollRule>;
  getPayrollRules(): Promise<SelectPayrollRule[]>;
  getPayrollRuleById(id: string): Promise<SelectPayrollRule | null>;
  getPayrollRuleByPosition(position: string): Promise<SelectPayrollRule | null>;
  updatePayrollRule(id: string, updates: Partial<InsertPayrollRule>): Promise<SelectPayrollRule | null>;
  deletePayrollRule(id: string): Promise<boolean>;
  createWorkSchedule(schedule: InsertWorkSchedule): Promise<SelectWorkSchedule>;
  getWorkSchedules(): Promise<SelectWorkSchedule[]>;
  getWorkScheduleById(id: string): Promise<SelectWorkSchedule | null>;
  updateWorkSchedule(id: string, updates: Partial<InsertWorkSchedule>): Promise<SelectWorkSchedule | null>;
  deleteWorkSchedule(id: string): Promise<boolean>;
  createSpecialRule(rule: InsertSpecialRule): Promise<SelectSpecialRule>;
  getSpecialRules(): Promise<SelectSpecialRule[]>;
  getSpecialRuleById(id: string): Promise<SelectSpecialRule | null>;
  updateSpecialRule(id: string, updates: Partial<InsertSpecialRule>): Promise<SelectSpecialRule | null>;
  deleteSpecialRule(id: string): Promise<boolean>;
  createTimeEntry(entry: InsertTimeEntry): Promise<SelectTimeEntry>;
  getTimeEntries(): Promise<SelectTimeEntry[]>;
  getTimeEntriesByEmployee(employeeId: string): Promise<SelectTimeEntry[]>;
  getTimeEntriesByDateRange(startDate: string, endDate: string): Promise<SelectTimeEntry[]>;
  getTimeEntryById(id: string): Promise<SelectTimeEntry | null>;
  updateTimeEntry(id: string, updates: Partial<InsertTimeEntry>): Promise<SelectTimeEntry | null>;
  deleteTimeEntry(id: string): Promise<boolean>;
  createPayrollCalculation(calculation: InsertPayrollCalculation): Promise<SelectPayrollCalculation>;
  getPayrollCalculations(): Promise<SelectPayrollCalculation[]>;
  getPayrollCalculationsByEmployee(employeeId: string): Promise<SelectPayrollCalculation[]>;
  getPayrollCalculationById(id: string): Promise<SelectPayrollCalculation | null>;
  updatePayrollCalculation(id: string, updates: Partial<InsertPayrollCalculation>): Promise<SelectPayrollCalculation | null>;
  deletePayrollCalculation(id: string): Promise<boolean>;
}

export class DemoStorage implements IStorage {
  // Usar datos de demo cargados
  private users = [...allDemoData.users] as SelectUser[];
  private employees = [...allDemoData.employees] as SelectEmployee[];
  private payrollRules = [...allDemoData.payrollRules] as SelectPayrollRule[];
  private workSchedules = [...allDemoData.workSchedules] as SelectWorkSchedule[];
  private specialRules = [...allDemoData.specialRules] as SelectSpecialRule[];
  private timeEntries = [...allDemoData.timeEntries] as SelectTimeEntry[];
  private payrollCalculations = [...allDemoData.payrollCalculations] as SelectPayrollCalculation[];

  // Users
  async createUser(user: InsertUser): Promise<SelectUser> {
    const newUser: SelectUser = { 
      ...user, 
      id: `user-${Date.now()}`, 
      createdAt: new Date() 
    };
    this.users.push(newUser);
    return newUser;
  }

  async getUserByUsername(username: string): Promise<SelectUser | null> {
    return this.users.find(u => u.username === username) || null;
  }

  // Employees
  async createEmployee(employee: InsertEmployee): Promise<SelectEmployee> {
    const newEmployee: SelectEmployee = { 
      ...employee, 
      id: `emp-${Date.now()}`, 
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.employees.push(newEmployee);
    return newEmployee;
  }

  async getEmployees(): Promise<SelectEmployee[]> {
    return this.employees.filter(e => e.isActive);
  }

  async getEmployeeById(id: string): Promise<SelectEmployee | null> {
    return this.employees.find(e => e.id === id) || null;
  }

  async updateEmployee(id: string, updates: Partial<InsertEmployee>): Promise<SelectEmployee | null> {
    const index = this.employees.findIndex(e => e.id === id);
    if (index === -1) return null;
    
    this.employees[index] = { 
      ...this.employees[index], 
      ...updates, 
      updatedAt: new Date() 
    };
    return this.employees[index];
  }

  async deleteEmployee(id: string): Promise<boolean> {
    const index = this.employees.findIndex(e => e.id === id);
    if (index === -1) return false;
    
    this.employees[index].isActive = false;
    return true;
  }

  // Payroll Rules
  async createPayrollRule(rule: InsertPayrollRule): Promise<SelectPayrollRule> {
    const newRule: SelectPayrollRule = { 
      ...rule, 
      id: `rule-${Date.now()}`, 
      isActive: true,
      createdAt: new Date()
    };
    this.payrollRules.push(newRule);
    return newRule;
  }

  async getPayrollRules(): Promise<SelectPayrollRule[]> {
    return this.payrollRules.filter(r => r.isActive);
  }

  async getPayrollRuleById(id: string): Promise<SelectPayrollRule | null> {
    return this.payrollRules.find(r => r.id === id) || null;
  }

  async getPayrollRuleByPosition(position: string): Promise<SelectPayrollRule | null> {
    return this.payrollRules.find(r => r.position === position && r.isActive) || null;
  }

  async updatePayrollRule(id: string, updates: Partial<InsertPayrollRule>): Promise<SelectPayrollRule | null> {
    const index = this.payrollRules.findIndex(r => r.id === id);
    if (index === -1) return null;
    
    this.payrollRules[index] = { ...this.payrollRules[index], ...updates };
    return this.payrollRules[index];
  }

  async deletePayrollRule(id: string): Promise<boolean> {
    const index = this.payrollRules.findIndex(r => r.id === id);
    if (index === -1) return false;
    
    this.payrollRules[index].isActive = false;
    return true;
  }

  // Work Schedules
  async createWorkSchedule(schedule: InsertWorkSchedule): Promise<SelectWorkSchedule> {
    const newSchedule: SelectWorkSchedule = { 
      ...schedule, 
      id: `schedule-${Date.now()}`, 
      isActive: true,
      createdAt: new Date()
    };
    this.workSchedules.push(newSchedule);
    return newSchedule;
  }

  async getWorkSchedules(): Promise<SelectWorkSchedule[]> {
    return this.workSchedules.filter(s => s.isActive);
  }

  async getWorkScheduleById(id: string): Promise<SelectWorkSchedule | null> {
    return this.workSchedules.find(s => s.id === id) || null;
  }

  async updateWorkSchedule(id: string, updates: Partial<InsertWorkSchedule>): Promise<SelectWorkSchedule | null> {
    const index = this.workSchedules.findIndex(s => s.id === id);
    if (index === -1) return null;
    
    this.workSchedules[index] = { ...this.workSchedules[index], ...updates };
    return this.workSchedules[index];
  }

  async deleteWorkSchedule(id: string): Promise<boolean> {
    const index = this.workSchedules.findIndex(s => s.id === id);
    if (index === -1) return false;
    
    this.workSchedules[index].isActive = false;
    return true;
  }

  // Special Rules
  async createSpecialRule(rule: InsertSpecialRule): Promise<SelectSpecialRule> {
    const newRule: SelectSpecialRule = { 
      ...rule, 
      id: `special-${Date.now()}`, 
      isActive: true,
      createdAt: new Date()
    };
    this.specialRules.push(newRule);
    return newRule;
  }

  async getSpecialRules(): Promise<SelectSpecialRule[]> {
    return this.specialRules.filter(r => r.isActive);
  }

  async getSpecialRuleById(id: string): Promise<SelectSpecialRule | null> {
    return this.specialRules.find(r => r.id === id) || null;
  }

  async updateSpecialRule(id: string, updates: Partial<InsertSpecialRule>): Promise<SelectSpecialRule | null> {
    const index = this.specialRules.findIndex(r => r.id === id);
    if (index === -1) return null;
    
    this.specialRules[index] = { ...this.specialRules[index], ...updates };
    return this.specialRules[index];
  }

  async deleteSpecialRule(id: string): Promise<boolean> {
    const index = this.specialRules.findIndex(r => r.id === id);
    if (index === -1) return false;
    
    this.specialRules[index].isActive = false;
    return true;
  }

  // Time Entries
  async createTimeEntry(entry: InsertTimeEntry): Promise<SelectTimeEntry> {
    const newEntry: SelectTimeEntry = { 
      ...entry, 
      id: `entry-${Date.now()}`, 
      createdAt: new Date()
    };
    this.timeEntries.push(newEntry);
    return newEntry;
  }

  async getTimeEntries(): Promise<SelectTimeEntry[]> {
    return this.timeEntries;
  }

  async getTimeEntriesByEmployee(employeeId: string): Promise<SelectTimeEntry[]> {
    return this.timeEntries.filter(e => e.employeeId === employeeId);
  }

  async getTimeEntriesByDateRange(startDate: string, endDate: string): Promise<SelectTimeEntry[]> {
    return this.timeEntries.filter(e => e.date >= startDate && e.date <= endDate);
  }

  async getTimeEntryById(id: string): Promise<SelectTimeEntry | null> {
    return this.timeEntries.find(e => e.id === id) || null;
  }

  async updateTimeEntry(id: string, updates: Partial<InsertTimeEntry>): Promise<SelectTimeEntry | null> {
    const index = this.timeEntries.findIndex(e => e.id === id);
    if (index === -1) return null;
    
    this.timeEntries[index] = { ...this.timeEntries[index], ...updates };
    return this.timeEntries[index];
  }

  async deleteTimeEntry(id: string): Promise<boolean> {
    const index = this.timeEntries.findIndex(e => e.id === id);
    if (index === -1) return false;
    
    this.timeEntries.splice(index, 1);
    return true;
  }

  // Payroll Calculations
  async createPayrollCalculation(calculation: InsertPayrollCalculation): Promise<SelectPayrollCalculation> {
    const newCalculation: SelectPayrollCalculation = { 
      ...calculation, 
      id: `calc-${Date.now()}`, 
      createdAt: new Date()
    };
    this.payrollCalculations.push(newCalculation);
    return newCalculation;
  }

  async getPayrollCalculations(): Promise<SelectPayrollCalculation[]> {
    return this.payrollCalculations;
  }

  async getPayrollCalculationsByEmployee(employeeId: string): Promise<SelectPayrollCalculation[]> {
    return this.payrollCalculations.filter(c => c.employeeId === employeeId);
  }

  async getPayrollCalculationById(id: string): Promise<SelectPayrollCalculation | null> {
    return this.payrollCalculations.find(c => c.id === id) || null;
  }

  async updatePayrollCalculation(id: string, updates: Partial<InsertPayrollCalculation>): Promise<SelectPayrollCalculation | null> {
    const index = this.payrollCalculations.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    this.payrollCalculations[index] = { ...this.payrollCalculations[index], ...updates };
    return this.payrollCalculations[index];
  }

  async deletePayrollCalculation(id: string): Promise<boolean> {
    const index = this.payrollCalculations.findIndex(c => c.id === id);
    if (index === -1) return false;
    
    this.payrollCalculations.splice(index, 1);
    return true;
  }
}