import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Users, Calculator, Settings, Clock, DollarSign, FileText, Database, Zap, Shield } from "lucide-react";

export default function DemoPage() {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const demoData = {
    employees: [
      { id: "1", name: "Juan Pérez", position: "Mesero", paymentType: "hourly", hourlyRate: 15.50, status: "Activo" },
      { id: "2", name: "María García", position: "Cocinero", paymentType: "hourly", hourlyRate: 18.00, status: "Activo" },
      { id: "3", name: "Carlos López", position: "Supervisor", paymentType: "fixed", fixedSalary: 3200.00, status: "Activo" },
      { id: "4", name: "Ana Martínez", position: "Cajero", paymentType: "hourly", hourlyRate: 16.00, status: "Activo" }
    ],
    payrollRules: [
      { position: "Mesero", baseRate: 15.50, overtimePercentage: 50.00, description: "Tarifa base para personal de servicio" },
      { position: "Cocinero", baseRate: 18.00, overtimePercentage: 50.00, description: "Tarifa base para personal de cocina" },
      { position: "Supervisor", baseRate: 22.00, overtimePercentage: 50.00, description: "Tarifa base para supervisores" },
      { position: "Cajero", baseRate: 16.00, overtimePercentage: 50.00, description: "Tarifa base para cajeros" }
    ],
    timeEntries: [
      { employee: "Juan Pérez", date: "2025-01-27", entryTime: "08:00", exitTime: "16:00", totalHours: 8.0, status: "Completo" },
      { employee: "Juan Pérez", date: "2025-01-28", entryTime: "08:00", exitTime: "17:00", totalHours: 9.0, status: "Completo" },
      { employee: "María García", date: "2025-01-27", entryTime: "10:00", exitTime: "18:00", totalHours: 8.0, status: "Completo" },
      { employee: "María García", date: "2025-01-28", entryTime: "10:00", exitTime: "19:30", totalHours: 9.5, status: "Completo" }
    ],
    payrollCalculations: [
      { employee: "Juan Pérez", period: "27/01 - 31/01", regularHours: 40.0, overtimeHours: 3.5, totalPay: 826.38 },
      { employee: "María García", period: "27/01 - 31/01", regularHours: 40.0, overtimeHours: 2.0, totalPay: 864.00 }
    ]
  };

  const features = [
    {
      id: "employees",
      title: "Gestión de Empleados",
      description: "Administra información de empleados con tipos de pago flexibles",
      icon: Users,
      data: demoData.employees,
      details: [
        "✓ Empleados por horas y salario fijo",
        "✓ Gestión de posiciones y tarifas",
        "✓ Estado activo/inactivo",
        "✓ Historial de cambios"
      ]
    },
    {
      id: "rules",
      title: "Reglas de Nómina",
      description: "Configura reglas de cálculo por posición y horarios",
      icon: Settings,
      data: demoData.payrollRules,
      details: [
        "✓ Tarifas base por posición",
        "✓ Porcentajes de horas extra",
        "✓ Recargos por horarios especiales",
        "✓ Configuración de feriados"
      ]
    },
    {
      id: "timeentries",
      title: "Control de Tiempo",
      description: "Registro de entradas y salidas de empleados",
      icon: Clock,
      data: demoData.timeEntries,
      details: [
        "✓ Registro de entradas/salidas",
        "✓ Cálculo automático de horas",
        "✓ Estados de tiempo trabajado",
        "✓ Validación de horarios"
      ]
    },
    {
      id: "calculations",
      title: "Cálculos de Nómina",
      description: "Motor de cálculo inteligente con reglas laborales",
      icon: Calculator,
      data: demoData.payrollCalculations,
      details: [
        "✓ Cálculo automático de salarios",
        "✓ Horas regulares y extras",
        "✓ Aplicación de recargos",
        "✓ Cumplimiento legal argentino"
      ]
    }
  ];

  const systemFeatures = [
    {
      title: "Base de Datos",
      description: "PostgreSQL con esquema ar_payrollFlex",
      icon: Database,
      points: ["Esquema específico para organización", "Migración automática al inicio", "Datos de prueba configurables", "Perfiles de ejecución (test/dev/prod)"]
    },
    {
      title: "API REST",
      description: "Endpoints para integración con n8n",
      icon: Zap,
      points: ["Autenticación JWT", "Endpoints RESTful", "Validación con Zod", "Logging estructurado"]
    },
    {
      title: "Seguridad",
      description: "Autenticación y autorización robusta",
      icon: Shield,
      points: ["Hash de contraseñas con bcrypt", "Tokens JWT seguros", "Middleware de autenticación", "Control de roles"]
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          PayrollFlex - Sistema Completo de Nóminas
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Sistema integral para gestión de nóminas en restaurantes pequeños con cálculos inteligentes, 
          cumplimiento legal y automatización completa.
        </p>
      </div>

      <Tabs defaultValue="features" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="features">Funcionalidades</TabsTrigger>
          <TabsTrigger value="architecture">Arquitectura</TabsTrigger>
          <TabsTrigger value="demo">Demo Interactiva</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Card key={feature.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setActiveDemo(activeDemo === feature.id ? null : feature.id)}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                    <div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {feature.details.map((detail, index) => (
                      <div key={index} className="text-sm text-gray-600 dark:text-gray-300">
                        {detail}
                      </div>
                    ))}
                  </div>
                  {activeDemo === feature.id && (
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-semibold mb-2">Datos de Ejemplo:</h4>
                      <div className="space-y-2 text-sm">
                        {Array.isArray(feature.data) && feature.data.slice(0, 2).map((item: any, index: number) => (
                          <div key={index} className="bg-white dark:bg-gray-700 p-2 rounded border">
                            {Object.entries(item).map(([key, value]) => (
                              <span key={key} className="mr-2">
                                <strong>{key}:</strong> {String(value)}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            {systemFeatures.map((feature, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <feature.icon className="h-8 w-8 text-green-600" />
                    <div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="text-sm text-gray-600 dark:text-gray-300">
                        • {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Perfiles de Ejecución
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Badge variant="destructive">TEST</Badge>
                  <p className="text-sm">Limpia tablas y agrega datos dummy para pruebas</p>
                </div>
                <div className="space-y-2">
                  <Badge variant="secondary">DEVELOPMENT</Badge>
                  <p className="text-sm">Agrega datos básicos si no existen</p>
                </div>
                <div className="space-y-2">
                  <Badge variant="default">PRODUCTION</Badge>
                  <p className="text-sm">Sin modificación de datos existentes</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demo" className="space-y-6">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Cálculo de Nómina en Tiempo Real</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Ejemplo de cálculo para empleado por horas con recargos
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Calculadora de Nómina - Juan Pérez (Mesero)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Datos del Empleado:</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Posición:</strong> Mesero</p>
                    <p><strong>Tarifa base:</strong> $15.50/hora</p>
                    <p><strong>Tipo de pago:</strong> Por horas</p>
                    <p><strong>Horas regulares (semana):</strong> 40 horas</p>
                    <p><strong>Horas extra:</strong> 3.5 horas</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Cálculo Detallado:</h4>
                  <div className="space-y-1 text-sm bg-gray-50 dark:bg-gray-800 p-3 rounded">
                    <p>Pago regular: 40h × $15.50 = <strong>$620.00</strong></p>
                    <p>Pago horas extra: 3.5h × $23.25 = <strong>$81.38</strong></p>
                    <p>Recargo dominical: <strong>$125.00</strong></p>
                    <hr className="my-2" />
                    <p className="text-lg"><strong>Total a pagar: $826.38</strong></p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="h-5 w-5" />
                  Control de Horarios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p><strong>Lunes:</strong> 08:00 - 16:00 (8h)</p>
                  <p><strong>Martes:</strong> 08:00 - 17:00 (9h) <Badge variant="secondary">+1h extra</Badge></p>
                  <p><strong>Miércoles:</strong> 08:00 - 16:30 (8.5h)</p>
                  <p><strong>Jueves:</strong> 08:00 - 18:00 (10h) <Badge variant="secondary">+2h extra</Badge></p>
                  <p><strong>Viernes:</strong> 08:00 - 16:00 (8h)</p>
                  <p><strong>Domingo:</strong> 10:00 - 14:00 (4h) <Badge variant="destructive">Dominical</Badge></p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Recargos Aplicados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>🕐 <strong>Horas Extra:</strong> +50% sobre tarifa base</p>
                  <p>📅 <strong>Domingo:</strong> +75% por trabajo dominical</p>
                  <p>🌙 <strong>Nocturno:</strong> +35% (22:00-06:00)</p>
                  <p>🎉 <strong>Feriados:</strong> +100% por días festivos</p>
                  <p>📋 <strong>Fin de Semana:</strong> +25% sábados</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="text-center pt-8">
        <div className="inline-flex gap-4">
          <Button>Ver Empleados</Button>
          <Button variant="outline">Configurar Reglas</Button>
          <Button variant="outline">Procesar Nómina</Button>
        </div>
      </div>
    </div>
  );
}