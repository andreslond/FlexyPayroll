-- Migración 001: Crear esquema y tablas iniciales
-- Fecha: 2025-02-02
-- Descripción: Configuración inicial del esquema ar_payrollFlex

-- Crear esquema si no existe
CREATE SCHEMA IF NOT EXISTS ar_payrollFlex;

-- Crear extensión UUID si no existe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS ar_payrollFlex.users (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabla de empleados
CREATE TABLE IF NOT EXISTS ar_payrollFlex.employees (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    position TEXT NOT NULL,
    payment_type TEXT NOT NULL CHECK (payment_type IN ('hourly', 'fixed')),
    hourly_rate DECIMAL(10,2),
    fixed_salary DECIMAL(10,2),
    is_active BOOLEAN DEFAULT true NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabla de reglas de nómina
CREATE TABLE IF NOT EXISTS ar_payrollFlex.payroll_rules (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    position TEXT NOT NULL,
    base_rate DECIMAL(10,2) NOT NULL,
    overtime_percentage DECIMAL(5,2) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by VARCHAR REFERENCES ar_payrollFlex.users(id)
);

-- Tabla de horarios de trabajo
CREATE TABLE IF NOT EXISTS ar_payrollFlex.work_schedules (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    max_hours DECIMAL(4,2) NOT NULL,
    surcharge_percentage DECIMAL(5,2) DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT true NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabla de reglas especiales
CREATE TABLE IF NOT EXISTS ar_payrollFlex.special_rules (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    surcharge_percentage DECIMAL(5,2) NOT NULL,
    applicable_on JSONB,
    is_active BOOLEAN DEFAULT true NOT NULL,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabla de entradas de tiempo
CREATE TABLE IF NOT EXISTS ar_payrollFlex.time_entries (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id VARCHAR REFERENCES ar_payrollFlex.employees(id) NOT NULL,
    date TEXT NOT NULL,
    entry_time TEXT NOT NULL,
    exit_time TEXT,
    total_hours DECIMAL(4,2),
    status TEXT DEFAULT 'incomplete' NOT NULL CHECK (status IN ('complete', 'incomplete', 'in_progress')),
    created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabla de cálculos de nómina
CREATE TABLE IF NOT EXISTS ar_payrollFlex.payroll_calculations (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id VARCHAR REFERENCES ar_payrollFlex.employees(id) NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    regular_hours DECIMAL(6,2) NOT NULL,
    overtime_hours DECIMAL(6,2) NOT NULL,
    regular_pay DECIMAL(12,2) NOT NULL,
    overtime_pay DECIMAL(12,2) NOT NULL,
    surcharge_pay DECIMAL(12,2) NOT NULL,
    total_pay DECIMAL(12,2) NOT NULL,
    calculation_details JSONB,
    created_at TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by VARCHAR REFERENCES ar_payrollFlex.users(id)
);

-- Crear índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_employees_position ON ar_payrollFlex.employees(position);
CREATE INDEX IF NOT EXISTS idx_employees_active ON ar_payrollFlex.employees(is_active);
CREATE INDEX IF NOT EXISTS idx_time_entries_employee ON ar_payrollFlex.time_entries(employee_id);
CREATE INDEX IF NOT EXISTS idx_time_entries_date ON ar_payrollFlex.time_entries(date);
CREATE INDEX IF NOT EXISTS idx_payroll_calculations_employee ON ar_payrollFlex.payroll_calculations(employee_id);
CREATE INDEX IF NOT EXISTS idx_payroll_calculations_period ON ar_payrollFlex.payroll_calculations(start_date, end_date);

-- Comentarios para documentación
COMMENT ON SCHEMA ar_payrollFlex IS 'Esquema del sistema PayrollFlex para gestión de nóminas de restaurantes';
COMMENT ON TABLE ar_payrollFlex.employees IS 'Información de empleados con tipos de pago por hora o salario fijo';
COMMENT ON TABLE ar_payrollFlex.payroll_rules IS 'Reglas de cálculo de nómina por posición';
COMMENT ON TABLE ar_payrollFlex.time_entries IS 'Registro de entradas y salidas de empleados';
COMMENT ON TABLE ar_payrollFlex.payroll_calculations IS 'Cálculos históricos de nómina por empleado';