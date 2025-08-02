import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { sql } from "drizzle-orm";
import { logger } from "../services/logger";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required");
}

// Handle different DATABASE_URL formats
let dbUrl = connectionString;
if (connectionString.startsWith('postgres://')) {
  dbUrl = connectionString.replace('postgres://', 'postgresql://');
}

const client = neon(dbUrl);
const db = drizzle(client);

export class DatabaseMigrator {
  static async createSchemaIfNotExists(): Promise<void> {
    try {
      logger.info("Verificando y creando esquema ar_payrollFlex...");
      
      await db.execute(sql`CREATE SCHEMA IF NOT EXISTS ar_payrollFlex`);
      
      logger.info("Esquema ar_payrollFlex creado o ya existe");
    } catch (error) {
      logger.error("Error creando esquema:", error);
      throw error;
    }
  }

  static async runMigrations(): Promise<void> {
    try {
      logger.info("Ejecutando migraciones de base de datos...");
      
      // Crear el esquema primero
      await this.createSchemaIfNotExists();
      
      // Ejecutar migraciones de Drizzle
      await migrate(db, { migrationsFolder: "./migrations" });
      
      logger.info("Migraciones completadas exitosamente");
    } catch (error) {
      logger.error("Error ejecutando migraciones:", error);
      throw error;
    }
  }

  static async seedTestData(): Promise<void> {
    const profile = process.env.NODE_ENV || 'development';
    
    if (profile === 'test') {
      logger.info("Ejecutando modo TEST: Limpiando y agregando datos dummy...");
      await this.clearTables();
      await this.insertTestData();
    } else if (profile === 'development') {
      logger.info("Ejecutando modo DEVELOPMENT: Agregando datos básicos si no existen...");
      await this.insertBasicDataIfEmpty();
    } else {
      logger.info("Ejecutando modo PRODUCTION: Sin modificación de datos");
    }
  }

  private static async clearTables(): Promise<void> {
    try {
      // Limpiar tablas en orden correcto (respetando foreign keys)
      await db.execute(sql`TRUNCATE ar_payrollFlex.payroll_calculations CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.time_entries CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.employees CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.special_rules CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.work_schedules CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.payroll_rules CASCADE`);
      await db.execute(sql`TRUNCATE ar_payrollFlex.users CASCADE`);
      
      logger.info("Tablas limpiadas exitosamente");
    } catch (error) {
      logger.error("Error limpiando tablas:", error);
      throw error;
    }
  }

  private static async insertTestData(): Promise<void> {
    try {
      // Insertar usuario administrador de prueba
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.users (id, username, password, role) 
        VALUES ('test-admin-1', 'admin', '$2b$10$hashedpassword', 'admin')
      `);

      // Insertar reglas de nómina de prueba
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.payroll_rules (id, position, base_rate, overtime_percentage, description, created_by) 
        VALUES 
          ('rule-1', 'Mesero', 15.50, 50.00, 'Tarifa base para meseros', 'test-admin-1'),
          ('rule-2', 'Cocinero', 18.00, 50.00, 'Tarifa base para cocineros', 'test-admin-1'),
          ('rule-3', 'Supervisor', 22.00, 50.00, 'Tarifa base para supervisores', 'test-admin-1')
      `);

      // Insertar horarios de trabajo
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.work_schedules (id, name, start_time, end_time, max_hours, surcharge_percentage) 
        VALUES 
          ('schedule-1', 'Turno Mañana', '08:00', '16:00', 8.00, 0.00),
          ('schedule-2', 'Turno Tarde', '16:00', '00:00', 8.00, 15.00),
          ('schedule-3', 'Turno Noche', '00:00', '08:00', 8.00, 25.00)
      `);

      // Insertar reglas especiales
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.special_rules (id, name, description, surcharge_percentage, applicable_on) 
        VALUES 
          ('special-1', 'Domingo', 'Recargo dominical', 75.00, '["sunday"]'),
          ('special-2', 'Feriado', 'Recargo por día festivo', 100.00, '["holiday"]'),
          ('special-3', 'Nocturno', 'Recargo nocturno (22:00-06:00)', 35.00, '["night"]')
      `);

      // Insertar empleados de prueba
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.employees (id, name, position, payment_type, hourly_rate, fixed_salary) 
        VALUES 
          ('emp-1', 'Juan Pérez', 'Mesero', 'hourly', 15.50, NULL),
          ('emp-2', 'María García', 'Cocinero', 'hourly', 18.00, NULL),
          ('emp-3', 'Carlos López', 'Supervisor', 'fixed', NULL, 3200.00),
          ('emp-4', 'Ana Martínez', 'Mesero', 'hourly', 15.50, NULL)
      `);

      // Insertar entradas de tiempo de prueba
      await db.execute(sql`
        INSERT INTO ar_payrollFlex.time_entries (id, employee_id, date, entry_time, exit_time, total_hours, status) 
        VALUES 
          ('entry-1', 'emp-1', '2025-01-01', '08:00', '16:00', 8.00, 'complete'),
          ('entry-2', 'emp-1', '2025-01-02', '08:00', '17:00', 9.00, 'complete'),
          ('entry-3', 'emp-2', '2025-01-01', '10:00', '18:00', 8.00, 'complete'),
          ('entry-4', 'emp-2', '2025-01-02', '10:00', '19:30', 9.50, 'complete')
      `);

      logger.info("Datos de prueba insertados exitosamente");
    } catch (error) {
      logger.error("Error insertando datos de prueba:", error);
      throw error;
    }
  }

  private static async insertBasicDataIfEmpty(): Promise<void> {
    try {
      // Verificar si ya existen datos
      const userCount = await db.execute(sql`SELECT COUNT(*) FROM ar_payrollFlex.users`);
      
      if (userCount.rows[0].count === '0') {
        // Insertar usuario administrador básico
        await db.execute(sql`
          INSERT INTO ar_payrollFlex.users (id, username, password, role) 
          VALUES ('admin-1', 'admin', '$2b$10$hashedpassword', 'admin')
        `);

        // Insertar configuraciones básicas
        await db.execute(sql`
          INSERT INTO ar_payrollFlex.payroll_rules (id, position, base_rate, overtime_percentage, description, created_by) 
          VALUES ('default-rule', 'General', 15.00, 50.00, 'Regla por defecto', 'admin-1')
        `);

        logger.info("Datos básicos insertados para development");
      }
    } catch (error) {
      logger.error("Error insertando datos básicos:", error);
      throw error;
    }
  }
}