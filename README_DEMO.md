# PayrollFlex - Sistema de Nóminas para Restaurantes

## 🌟 Funcionalidades Principales

### 1. Gestión de Empleados
- **Tipos de Pago**: Empleados por horas y salario fijo
- **Posiciones**: Mesero, Cocinero, Supervisor, Cajero, Bartender
- **Estado Activo/Inactivo**: Control de empleados activos
- **Información Completa**: Nombre, posición, tarifas personalizadas

### 2. Motor de Cálculo Inteligente
- **Horas Regulares**: Cálculo automático hasta límite semanal
- **Horas Extra**: +50% sobre tarifa base después de 40 horas
- **Recargos Especiales**:
  - Domingo: +75% 
  - Feriados: +100%
  - Nocturno (22:00-06:00): +35%
  - Fin de semana: +25%

### 3. Control de Tiempo
- **Registro de Entradas/Salidas**: Sistema completo de fichaje
- **Cálculo Automático**: Horas trabajadas por día/semana
- **Estados de Tiempo**: Completo, incompleto, en progreso
- **Validación de Horarios**: Detección automática de inconsistencias

### 4. Configuración Flexible
- **Reglas por Posición**: Tarifas base y recargos específicos
- **Horarios de Trabajo**: Turnos mañana, tarde, noche
- **Reglas Especiales**: Configuración de recargos excepcionales
- **Perfiles de Ejecución**: Test, Development, Production

## 🏗️ Arquitectura Técnica

### Base de Datos
```sql
Esquema: ar_payrollFlex
├── users (autenticación)
├── employees (información personal)
├── payroll_rules (reglas por posición)
├── work_schedules (horarios de trabajo)
├── special_rules (recargos especiales)
├── time_entries (registro de tiempo)
└── payroll_calculations (cálculos históricos)
```

### Backend (Node.js + Express)
- **API REST**: Endpoints para integración con n8n
- **Autenticación JWT**: Tokens seguros con expiración
- **Validación Zod**: Validación de datos de entrada
- **Logging Estructurado**: Seguimiento completo de operaciones

### Frontend (React + TypeScript)
- **shadcn/ui**: Componentes modernos y accesibles
- **React Query**: Gestión de estado del servidor
- **Wouter**: Enrutamiento ligero
- **Tailwind CSS**: Diseño responsivo

## 🔧 Perfiles de Ejecución

### Modo TEST
```bash
NODE_ENV=test npm run dev
```
- Limpia todas las tablas
- Inserta datos dummy para pruebas
- Empleados de ejemplo con horarios completos
- Cálculos de nómina históricos

### Modo DEVELOPMENT
```bash
NODE_ENV=development npm run dev
```
- Mantiene datos existentes
- Agrega configuración básica si está vacío
- Usuario administrador por defecto

### Modo PRODUCTION
```bash
NODE_ENV=production npm start
```
- No modifica datos existentes
- Solo operaciones de consulta y cálculo
- Logging completo para auditoría

## 📊 Ejemplo de Cálculo de Nómina

**Empleado**: Juan Pérez (Mesero)
**Período**: 27/01 - 31/01/2025

```
Datos del empleado:
├── Tarifa base: $15.50/hora
├── Horas regulares: 40 horas
├── Horas extra: 3.5 horas
└── Trabajo dominical: 4 horas

Cálculo detallado:
├── Pago regular: 40h × $15.50 = $620.00
├── Pago horas extra: 3.5h × $23.25 = $81.38
├── Recargo dominical: 4h × $15.50 × 75% = $46.50
└── TOTAL A PAGAR: $747.88
```

## 🔗 Integración con n8n

El sistema expone endpoints REST para automatización:

```javascript
// Consultar empleados activos
GET /api/employees?active=true

// Registrar entrada de tiempo
POST /api/time-entries
{
  "employeeId": "emp-123",
  "date": "2025-02-02",
  "entryTime": "08:00"
}

// Calcular nómina
POST /api/payroll/calculate
{
  "employeeIds": ["emp-123", "emp-456"],
  "startDate": "2025-01-27",
  "endDate": "2025-02-02"
}
```

## 🚀 Comandos Disponibles

```bash
# Desarrollo normal
npm run dev

# Desarrollo con datos de prueba
npm run dev:test

# Migración manual de base de datos
npm run db:create-schema
npm run db:seed-test

# Reset completo (TEST)
npm run db:reset-test

# Reset suave (DEVELOPMENT)
npm run db:reset-dev
```

## 📋 Cumplimiento Legal (Argentina)

- ✅ Recargo dominical (75%)
- ✅ Recargo nocturno (35%)
- ✅ Horas extra (50%)
- ✅ Días feriados (100%)
- ✅ Registro de jornadas laborales
- ✅ Cálculo de aportes (preparado)

## 🔐 Seguridad

- **Autenticación**: JWT con tokens de 24 horas
- **Hashing**: bcrypt para contraseñas
- **Validación**: Zod para entrada de datos
- **Autorización**: Control basado en roles
- **Auditoría**: Logging completo de operaciones