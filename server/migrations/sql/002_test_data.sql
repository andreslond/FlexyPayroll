-- Migración 002: Datos de prueba para desarrollo y testing
-- Fecha: 2025-02-02
-- Descripción: Datos dummy para restaurante de prueba

-- Insertar usuario administrador (password: admin123)
INSERT INTO ar_payrollFlex.users (id, username, password, role) 
VALUES ('550e8400-e29b-41d4-a716-446655440000', 'admin', '$2b$10$rOzJZK5tR5PZqpEr9KqS2eO7Xy9XjMUYQFVhZw4QXP1mwG3WdKJ9S', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Insertar reglas de nómina por posición
INSERT INTO ar_payrollFlex.payroll_rules (id, position, base_rate, overtime_percentage, description, created_by) 
VALUES 
  ('rule-mesero', 'Mesero', 15.50, 50.00, 'Tarifa base para personal de servicio', '550e8400-e29b-41d4-a716-446655440000'),
  ('rule-cocinero', 'Cocinero', 18.00, 50.00, 'Tarifa base para personal de cocina', '550e8400-e29b-41d4-a716-446655440000'),
  ('rule-supervisor', 'Supervisor', 22.00, 50.00, 'Tarifa base para supervisores', '550e8400-e29b-41d4-a716-446655440000'),
  ('rule-cajero', 'Cajero', 16.00, 50.00, 'Tarifa base para cajeros', '550e8400-e29b-41d4-a716-446655440000'),
  ('rule-bartender', 'Bartender', 17.50, 50.00, 'Tarifa base para bartenders', '550e8400-e29b-41d4-a716-446655440000')
ON CONFLICT (id) DO NOTHING;

-- Insertar horarios de trabajo
INSERT INTO ar_payrollFlex.work_schedules (id, name, start_time, end_time, max_hours, surcharge_percentage) 
VALUES 
  ('schedule-morning', 'Turno Mañana', '08:00', '16:00', 8.00, 0.00),
  ('schedule-afternoon', 'Turno Tarde', '16:00', '00:00', 8.00, 15.00),
  ('schedule-night', 'Turno Noche', '00:00', '08:00', 8.00, 25.00),
  ('schedule-weekend', 'Fin de Semana', '10:00', '22:00', 12.00, 20.00)
ON CONFLICT (id) DO NOTHING;

-- Insertar reglas especiales de recargos
INSERT INTO ar_payrollFlex.special_rules (id, name, description, surcharge_percentage, applicable_on) 
VALUES 
  ('special-sunday', 'Domingo', 'Recargo dominical según legislación laboral', 75.00, '["sunday"]'),
  ('special-holiday', 'Feriado', 'Recargo por días festivos nacionales', 100.00, '["holiday"]'),
  ('special-night', 'Nocturno', 'Recargo nocturno (22:00-06:00)', 35.00, '["night"]'),
  ('special-overtime', 'Horas Extra', 'Recargo por trabajo en horas extras', 50.00, '["overtime"]'),
  ('special-weekend', 'Fin de Semana', 'Recargo para trabajo en fin de semana', 25.00, '["saturday", "sunday"]')
ON CONFLICT (id) DO NOTHING;

-- Insertar empleados de prueba
INSERT INTO ar_payrollFlex.employees (id, name, position, payment_type, hourly_rate, fixed_salary) 
VALUES 
  ('emp-juan-perez', 'Juan Pérez', 'Mesero', 'hourly', 15.50, NULL),
  ('emp-maria-garcia', 'María García', 'Cocinero', 'hourly', 18.00, NULL),
  ('emp-carlos-lopez', 'Carlos López', 'Supervisor', 'fixed', NULL, 3200.00),
  ('emp-ana-martinez', 'Ana Martínez', 'Cajero', 'hourly', 16.00, NULL),
  ('emp-luis-rodriguez', 'Luis Rodríguez', 'Bartender', 'hourly', 17.50, NULL),
  ('emp-sofia-herrera', 'Sofía Herrera', 'Mesero', 'hourly', 15.50, NULL),
  ('emp-diego-morales', 'Diego Morales', 'Cocinero', 'hourly', 18.00, NULL),
  ('emp-valentina-cruz', 'Valentina Cruz', 'Cajero', 'hourly', 16.00, NULL)
ON CONFLICT (id) DO NOTHING;

-- Insertar entradas de tiempo para la semana actual
INSERT INTO ar_payrollFlex.time_entries (id, employee_id, date, entry_time, exit_time, total_hours, status) 
VALUES 
  -- Juan Pérez - Mesero
  ('entry-juan-mon', 'emp-juan-perez', '2025-01-27', '08:00', '16:00', 8.00, 'complete'),
  ('entry-juan-tue', 'emp-juan-perez', '2025-01-28', '08:00', '17:00', 9.00, 'complete'),
  ('entry-juan-wed', 'emp-juan-perez', '2025-01-29', '08:00', '16:30', 8.50, 'complete'),
  ('entry-juan-thu', 'emp-juan-perez', '2025-01-30', '08:00', '18:00', 10.00, 'complete'),
  ('entry-juan-fri', 'emp-juan-perez', '2025-01-31', '08:00', '16:00', 8.00, 'complete'),
  
  -- María García - Cocinero
  ('entry-maria-mon', 'emp-maria-garcia', '2025-01-27', '10:00', '18:00', 8.00, 'complete'),
  ('entry-maria-tue', 'emp-maria-garcia', '2025-01-28', '10:00', '19:30', 9.50, 'complete'),
  ('entry-maria-wed', 'emp-maria-garcia', '2025-01-29', '10:00', '18:30', 8.50, 'complete'),
  ('entry-maria-thu', 'emp-maria-garcia', '2025-01-30', '10:00', '20:00', 10.00, 'complete'),
  ('entry-maria-fri', 'emp-maria-garcia', '2025-01-31', '10:00', '18:00', 8.00, 'complete'),
  
  -- Ana Martínez - Cajero
  ('entry-ana-mon', 'emp-ana-martinez', '2025-01-27', '16:00', '00:00', 8.00, 'complete'),
  ('entry-ana-tue', 'emp-ana-martinez', '2025-01-28', '16:00', '01:00', 9.00, 'complete'),
  ('entry-ana-wed', 'emp-ana-martinez', '2025-01-29', '16:00', '00:30', 8.50, 'complete'),
  ('entry-ana-thu', 'emp-ana-martinez', '2025-01-30', '16:00', '02:00', 10.00, 'complete'),
  ('entry-ana-fri', 'emp-ana-martinez', '2025-01-31', '16:00', '00:00', 8.00, 'complete'),
  
  -- Luis Rodríguez - Bartender
  ('entry-luis-fri', 'emp-luis-rodriguez', '2025-01-31', '18:00', '02:00', 8.00, 'complete'),
  ('entry-luis-sat', 'emp-luis-rodriguez', '2025-02-01', '18:00', '03:00', 9.00, 'complete'),
  ('entry-luis-sun', 'emp-luis-rodriguez', '2025-02-02', '18:00', '01:00', 7.00, 'complete')
ON CONFLICT (id) DO NOTHING;

-- Insertar algunos cálculos de nómina históricos
INSERT INTO ar_payrollFlex.payroll_calculations (
  id, employee_id, start_date, end_date, 
  regular_hours, overtime_hours, regular_pay, overtime_pay, surcharge_pay, total_pay,
  calculation_details, created_by
) 
VALUES 
  (
    'calc-juan-week1', 'emp-juan-perez', '2025-01-20', '2025-01-26',
    40.00, 3.50, 620.00, 81.38, 125.00, 826.38,
    '{"base_rate": 15.50, "overtime_rate": 23.25, "sunday_worked": true, "night_hours": 0}',
    '550e8400-e29b-41d4-a716-446655440000'
  ),
  (
    'calc-maria-week1', 'emp-maria-garcia', '2025-01-20', '2025-01-26',
    40.00, 2.00, 720.00, 54.00, 90.00, 864.00,
    '{"base_rate": 18.00, "overtime_rate": 27.00, "sunday_worked": true, "night_hours": 0}',
    '550e8400-e29b-41d4-a716-446655440000'
  )
ON CONFLICT (id) DO NOTHING;

-- Crear algunos índices adicionales para optimización
CREATE INDEX IF NOT EXISTS idx_time_entries_employee_date ON ar_payrollFlex.time_entries(employee_id, date);
CREATE INDEX IF NOT EXISTS idx_payroll_rules_position ON ar_payrollFlex.payroll_rules(position);
CREATE INDEX IF NOT EXISTS idx_special_rules_active ON ar_payrollFlex.special_rules(is_active);