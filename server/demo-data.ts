// Datos de demostración para el sistema PayrollFlex
export const demoUsers = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    username: 'admin',
    password: '$2b$10$rOzJZK5tR5PZqpEr9KqS2eO7Xy9XjMUYQFVhZw4QXP1mwG3WdKJ9S', // admin123
    role: 'admin',
    createdAt: new Date('2025-01-01T00:00:00Z')
  }
];

export const demoEmployees = [
  {
    id: 'emp-juan-perez',
    name: 'Juan Pérez',
    position: 'Mesero',
    paymentType: 'hourly',
    hourlyRate: '15.50',
    fixedSalary: null,
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'emp-maria-garcia',
    name: 'María García',
    position: 'Cocinero',
    paymentType: 'hourly',
    hourlyRate: '18.00',
    fixedSalary: null,
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'emp-carlos-lopez',
    name: 'Carlos López',
    position: 'Supervisor',
    paymentType: 'fixed',
    hourlyRate: null,
    fixedSalary: '3200.00',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'emp-ana-martinez',
    name: 'Ana Martínez',
    position: 'Cajero',
    paymentType: 'hourly',
    hourlyRate: '16.00',
    fixedSalary: null,
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'emp-luis-rodriguez',
    name: 'Luis Rodríguez',
    position: 'Bartender',
    paymentType: 'hourly',
    hourlyRate: '17.50',
    fixedSalary: null,
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    updatedAt: new Date('2025-01-01T00:00:00Z')
  }
];

export const demoPayrollRules = [
  {
    id: 'rule-mesero',
    position: 'Mesero',
    baseRate: '15.50',
    overtimePercentage: '50.00',
    description: 'Tarifa base para personal de servicio',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'rule-cocinero',
    position: 'Cocinero',
    baseRate: '18.00',
    overtimePercentage: '50.00',
    description: 'Tarifa base para personal de cocina',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'rule-supervisor',
    position: 'Supervisor',
    baseRate: '22.00',
    overtimePercentage: '50.00',
    description: 'Tarifa base para supervisores',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'rule-cajero',
    position: 'Cajero',
    baseRate: '16.00',
    overtimePercentage: '50.00',
    description: 'Tarifa base para cajeros',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'rule-bartender',
    position: 'Bartender',
    baseRate: '17.50',
    overtimePercentage: '50.00',
    description: 'Tarifa base para bartenders',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  }
];

export const demoWorkSchedules = [
  {
    id: 'schedule-morning',
    name: 'Turno Mañana',
    startTime: '08:00',
    endTime: '16:00',
    maxHours: '8.00',
    surchargePercentage: '0.00',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'schedule-afternoon',
    name: 'Turno Tarde',
    startTime: '16:00',
    endTime: '00:00',
    maxHours: '8.00',
    surchargePercentage: '15.00',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'schedule-night',
    name: 'Turno Noche',
    startTime: '00:00',
    endTime: '08:00',
    maxHours: '8.00',
    surchargePercentage: '25.00',
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  }
];

export const demoSpecialRules = [
  {
    id: 'special-sunday',
    name: 'Domingo',
    description: 'Recargo dominical según legislación laboral argentina',
    surchargePercentage: '75.00',
    applicableOn: ['sunday'],
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'special-holiday',
    name: 'Feriado',
    description: 'Recargo por días festivos nacionales',
    surchargePercentage: '100.00',
    applicableOn: ['holiday'],
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'special-night',
    name: 'Nocturno',
    description: 'Recargo nocturno (22:00-06:00)',
    surchargePercentage: '35.00',
    applicableOn: ['night'],
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  },
  {
    id: 'special-weekend',
    name: 'Fin de Semana',
    description: 'Recargo para trabajo en fin de semana',
    surchargePercentage: '25.00',
    applicableOn: ['saturday', 'sunday'],
    isActive: true,
    createdAt: new Date('2025-01-01T00:00:00Z')
  }
];

export const demoTimeEntries = [
  // Juan Pérez - Semana ejemplo
  {
    id: 'entry-juan-mon',
    employeeId: 'emp-juan-perez',
    date: '2025-01-27',
    entryTime: '08:00',
    exitTime: '16:00',
    totalHours: '8.00',
    status: 'complete',
    createdAt: new Date('2025-01-27T08:00:00Z')
  },
  {
    id: 'entry-juan-tue',
    employeeId: 'emp-juan-perez',
    date: '2025-01-28',
    entryTime: '08:00',
    exitTime: '17:00',
    totalHours: '9.00',
    status: 'complete',
    createdAt: new Date('2025-01-28T08:00:00Z')
  },
  {
    id: 'entry-juan-wed',
    employeeId: 'emp-juan-perez',
    date: '2025-01-29',
    entryTime: '08:00',
    exitTime: '16:30',
    totalHours: '8.50',
    status: 'complete',
    createdAt: new Date('2025-01-29T08:00:00Z')
  },
  {
    id: 'entry-juan-thu',
    employeeId: 'emp-juan-perez',
    date: '2025-01-30',
    entryTime: '08:00',
    exitTime: '18:00',
    totalHours: '10.00',
    status: 'complete',
    createdAt: new Date('2025-01-30T08:00:00Z')
  },
  {
    id: 'entry-juan-fri',
    employeeId: 'emp-juan-perez',
    date: '2025-01-31',
    entryTime: '08:00',
    exitTime: '16:00',
    totalHours: '8.00',
    status: 'complete',
    createdAt: new Date('2025-01-31T08:00:00Z')
  },
  {
    id: 'entry-juan-sun',
    employeeId: 'emp-juan-perez',
    date: '2025-02-02',
    entryTime: '10:00',
    exitTime: '14:00',
    totalHours: '4.00',
    status: 'complete',
    createdAt: new Date('2025-02-02T10:00:00Z')
  },
  // María García - Cocinero
  {
    id: 'entry-maria-mon',
    employeeId: 'emp-maria-garcia',
    date: '2025-01-27',
    entryTime: '10:00',
    exitTime: '18:00',
    totalHours: '8.00',
    status: 'complete',
    createdAt: new Date('2025-01-27T10:00:00Z')
  },
  {
    id: 'entry-maria-tue',
    employeeId: 'emp-maria-garcia',
    date: '2025-01-28',
    entryTime: '10:00',
    exitTime: '19:30',
    totalHours: '9.50',
    status: 'complete',
    createdAt: new Date('2025-01-28T10:00:00Z')
  },
  {
    id: 'entry-maria-wed',
    employeeId: 'emp-maria-garcia',
    date: '2025-01-29',
    entryTime: '10:00',
    exitTime: '18:30',
    totalHours: '8.50',
    status: 'complete',
    createdAt: new Date('2025-01-29T10:00:00Z')
  },
  {
    id: 'entry-maria-thu',
    employeeId: 'emp-maria-garcia',
    date: '2025-01-30',
    entryTime: '10:00',
    exitTime: '20:00',
    totalHours: '10.00',
    status: 'complete',
    createdAt: new Date('2025-01-30T10:00:00Z')
  },
  {
    id: 'entry-maria-fri',
    employeeId: 'emp-maria-garcia',
    date: '2025-01-31',
    entryTime: '10:00',
    exitTime: '18:00',
    totalHours: '8.00',
    status: 'complete',
    createdAt: new Date('2025-01-31T10:00:00Z')
  }
];

export const demoPayrollCalculations = [
  {
    id: 'calc-juan-week1',
    employeeId: 'emp-juan-perez',
    startDate: '2025-01-27',
    endDate: '2025-02-02',
    regularHours: '40.00',
    overtimeHours: '3.50',
    regularPay: '620.00',
    overtimePay: '81.38',
    surchargePay: '46.50',
    totalPay: '747.88',
    calculationDetails: {
      baseRate: 15.50,
      overtimeRate: 23.25,
      sundayHours: 4.0,
      sundayRate: 27.13,
      details: 'Incluye 4 horas dominicales con recargo del 75%'
    },
    createdAt: new Date('2025-02-02T18:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'calc-maria-week1',
    employeeId: 'emp-maria-garcia',
    startDate: '2025-01-27',
    endDate: '2025-01-31',
    regularHours: '40.00',
    overtimeHours: '4.00',
    regularPay: '720.00',
    overtimePay: '108.00',
    surchargePay: '0.00',
    totalPay: '828.00',
    calculationDetails: {
      baseRate: 18.00,
      overtimeRate: 27.00,
      sundayHours: 0,
      details: 'Semana regular con 4 horas extra'
    },
    createdAt: new Date('2025-01-31T18:00:00Z'),
    createdBy: '550e8400-e29b-41d4-a716-446655440000'
  }
];

// Datos consolidados para exportación
export const allDemoData = {
  users: demoUsers,
  employees: demoEmployees,
  payrollRules: demoPayrollRules,
  workSchedules: demoWorkSchedules,
  specialRules: demoSpecialRules,
  timeEntries: demoTimeEntries,
  payrollCalculations: demoPayrollCalculations
};