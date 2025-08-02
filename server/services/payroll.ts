import { storage } from "../storage";
import type { PayrollCalculationRequest, TimeEntry, Employee, PayrollRule, WorkSchedule, SpecialRule } from "@shared/schema";
import { logger } from "./logger";

export interface PayrollCalculationResult {
  employeeId: string;
  employeeName: string;
  position: string;
  regularHours: number;
  overtimeHours: number;
  surcharges: number;
  totalAmount: number;
  details: {
    timeEntries: TimeEntry[];
    appliedRules: {
      baseRate: number;
      overtimeRate: number;
      appliedSurcharges: Array<{
        name: string;
        percentage: number;
        amount: number;
      }>;
    };
  };
}

export class PayrollService {
  async calculatePayroll(request: PayrollCalculationRequest): Promise<PayrollCalculationResult[]> {
    try {
      logger.info("Starting payroll calculation", { request });

      const employees = request.employeeId 
        ? [await storage.getEmployee(request.employeeId)].filter(Boolean) as Employee[]
        : await storage.getEmployees();

      const results: PayrollCalculationResult[] = [];

      for (const employee of employees) {
        if (!employee.isActive) continue;

        const result = await this.calculateEmployeePayroll(employee, request.startDate, request.endDate);
        results.push(result);

        // Save calculation to database
        await storage.createPayrollCalculation({
          employeeId: employee.id,
          startDate: request.startDate,
          endDate: request.endDate,
          regularHours: result.regularHours.toString(),
          overtimeHours: result.overtimeHours.toString(),
          surcharges: result.surcharges.toString(),
          totalAmount: result.totalAmount.toString(),
          calculationDetails: result.details,
          createdBy: "system", // This should come from authenticated user
        });
      }

      logger.info("Payroll calculation completed", { resultCount: results.length });
      return results;

    } catch (error) {
      logger.error("Error calculating payroll", { error, request });
      throw error;
    }
  }

  private async calculateEmployeePayroll(
    employee: Employee, 
    startDate: string, 
    endDate: string
  ): Promise<PayrollCalculationResult> {
    
    // Get time entries for the period
    const timeEntries = await storage.getTimeEntries({
      employeeId: employee.id,
      startDate,
      endDate,
    });

    // Get applicable payroll rules
    const payrollRules = await storage.getActivePayrollRules();
    const employeeRule = payrollRules.find(rule => rule.position === employee.position);
    
    if (!employeeRule) {
      throw new Error(`No payroll rule found for position: ${employee.position}`);
    }

    // Get work schedules and special rules
    const workSchedules = await storage.getActiveWorkSchedules();
    const specialRules = await storage.getActiveSpecialRules();

    // Calculate hours
    const { regularHours, overtimeHours } = this.calculateHours(timeEntries, workSchedules);

    // Calculate base pay
    const baseRate = parseFloat(employeeRule.baseRate);
    const overtimeRate = baseRate * (parseFloat(employeeRule.overtimePercentage) / 100);

    const regularPay = regularHours * baseRate;
    const overtimePay = overtimeHours * overtimeRate;

    // Calculate surcharges
    const { surcharges, appliedSurcharges } = this.calculateSurcharges(
      timeEntries,
      regularPay + overtimePay,
      specialRules,
      workSchedules
    );

    const totalAmount = regularPay + overtimePay + surcharges;

    return {
      employeeId: employee.id,
      employeeName: employee.name,
      position: employee.position,
      regularHours,
      overtimeHours,
      surcharges,
      totalAmount,
      details: {
        timeEntries,
        appliedRules: {
          baseRate,
          overtimeRate,
          appliedSurcharges,
        },
      },
    };
  }

  private calculateHours(timeEntries: TimeEntry[], workSchedules: WorkSchedule[]): {
    regularHours: number;
    overtimeHours: number;
  } {
    let totalRegularHours = 0;
    let totalOvertimeHours = 0;

    for (const entry of timeEntries) {
      if (!entry.exitTime || !entry.totalHours) continue;

      const hoursWorked = parseFloat(entry.totalHours);
      
      // Find applicable work schedule (simplified - you might want more complex logic)
      const schedule = workSchedules[0]; // Using first schedule for simplicity
      const maxRegularHours = schedule ? parseFloat(schedule.maxHours) : 8;

      if (hoursWorked <= maxRegularHours) {
        totalRegularHours += hoursWorked;
      } else {
        totalRegularHours += maxRegularHours;
        totalOvertimeHours += (hoursWorked - maxRegularHours);
      }
    }

    return {
      regularHours: totalRegularHours,
      overtimeHours: totalOvertimeHours,
    };
  }

  private calculateSurcharges(
    timeEntries: TimeEntry[],
    basePay: number,
    specialRules: SpecialRule[],
    workSchedules: WorkSchedule[]
  ): {
    surcharges: number;
    appliedSurcharges: Array<{
      name: string;
      percentage: number;
      amount: number;
    }>;
  } {
    let totalSurcharges = 0;
    const appliedSurcharges: Array<{
      name: string;
      percentage: number;
      amount: number;
    }> = [];

    // Apply night shift surcharges
    for (const entry of timeEntries) {
      if (!entry.exitTime) continue;

      const entryHour = parseInt(entry.entryTime.split(':')[0]);
      const exitHour = entry.exitTime ? parseInt(entry.exitTime.split(':')[0]) : 0;

      // Check if work was during night hours (simplified logic)
      if (entryHour >= 18 || exitHour <= 6) {
        const nightSchedule = workSchedules.find(s => s.name.toLowerCase().includes('nocturna'));
        if (nightSchedule) {
          const surchargePercentage = parseFloat(nightSchedule.surchargePercentage);
          const surchargeAmount = basePay * (surchargePercentage / 100);
          
          totalSurcharges += surchargeAmount;
          appliedSurcharges.push({
            name: nightSchedule.name,
            percentage: surchargePercentage,
            amount: surchargeAmount,
          });
        }
      }
    }

    // Apply special rules (Sunday, holidays, etc.)
    for (const rule of specialRules) {
      // Simplified logic - you'd implement proper date checking here
      const shouldApply = this.shouldApplySpecialRule(rule, timeEntries);
      
      if (shouldApply) {
        const surchargePercentage = parseFloat(rule.surchargePercentage);
        const surchargeAmount = basePay * (surchargePercentage / 100);
        
        totalSurcharges += surchargeAmount;
        appliedSurcharges.push({
          name: rule.name,
          percentage: surchargePercentage,
          amount: surchargeAmount,
        });
      }
    }

    return {
      surcharges: totalSurcharges,
      appliedSurcharges,
    };
  }

  private shouldApplySpecialRule(rule: SpecialRule, timeEntries: TimeEntry[]): boolean {
    // Simplified logic - you'd implement proper business logic here
    // Check if work was on Sunday, holiday, etc. based on rule.applicableOn
    
    for (const entry of timeEntries) {
      const entryDate = new Date(entry.date);
      const dayOfWeek = entryDate.getDay();
      
      // Example: Apply Sunday surcharge
      if (rule.name.toLowerCase().includes('dominical') && dayOfWeek === 0) {
        return true;
      }
      
      // Example: Apply holiday surcharge
      if (rule.name.toLowerCase().includes('festivo')) {
        // You'd check against a holidays calendar here
        return false; // Simplified
      }
    }
    
    return false;
  }
}

export const payrollService = new PayrollService();
