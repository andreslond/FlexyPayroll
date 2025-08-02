import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, DollarSign, Plug, Calculator, Settings, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";

interface DashboardStats {
  activeEmployees: number;
  hoursProcessed: number;
  totalPayroll: number;
  apiCalls: number;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const statCards = [
    {
      title: "Empleados Activos",
      value: stats?.activeEmployees || 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      change: "+12%",
      changeLabel: "vs mes anterior",
    },
    {
      title: "Horas Procesadas",
      value: stats?.hoursProcessed || 0,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      change: "+8%",
      changeLabel: "esta semana",
    },
    {
      title: "Nómina Total",
      value: new Intl.NumberFormat('es-CO', { 
        style: 'currency', 
        currency: 'COP',
        minimumFractionDigits: 0,
      }).format(stats?.totalPayroll || 0),
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
      change: null,
      changeLabel: "Período actual",
    },
    {
      title: "API Calls",
      value: stats?.apiCalls || 0,
      icon: Plug,
      color: "text-gray-600",
      bgColor: "bg-gray-100",
      change: "99.8%",
      changeLabel: "uptime",
    },
  ];

  const quickActions = [
    {
      title: "Calcular Nómina",
      description: "Procesar cálculos de nómina",
      icon: Calculator,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      hoverBg: "hover:bg-blue-100",
      onClick: () => setLocation("/payroll-calculation"),
    },
    {
      title: "Configurar Reglas",
      description: "Gestionar reglas de pago",
      icon: Settings,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      hoverBg: "hover:bg-gray-100",
      onClick: () => setLocation("/configuration"),
    },
    {
      title: "Ver Reportes",
      description: "Análisis y reportes",
      icon: BarChart3,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      hoverBg: "hover:bg-gray-100",
      onClick: () => setLocation("/reports"),
    },
  ];

  const systemStatus = [
    {
      name: "Base de Datos (Supabase)",
      status: "Conectado",
      color: "text-green-600",
      dotColor: "bg-green-600",
    },
    {
      name: "API REST",
      status: "Activo",
      color: "text-green-600",
      dotColor: "bg-green-600",
    },
    {
      name: "Autenticación JWT",
      status: "Operativo",
      color: "text-green-600",
      dotColor: "bg-green-600",
    },
    {
      name: "Integración n8n",
      status: "Configurando",
      color: "text-orange-600",
      dotColor: "bg-orange-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard de Nóminas</h2>
          <p className="text-gray-600">Resumen general del sistema de nóminas flexible</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard de Nóminas</h2>
        <p className="text-gray-600">Resumen general del sistema de nóminas flexible</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`${stat.color} w-6 h-6`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  {stat.change && (
                    <span className="text-green-600 font-medium">{stat.change}</span>
                  )}
                  <span className="text-gray-500 ml-2">{stat.changeLabel}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions and System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border border-gray-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className={`w-full flex items-center justify-between p-4 ${action.bgColor} ${action.hoverBg} transition-colors h-auto`}
                    onClick={action.onClick}
                  >
                    <div className="flex items-center">
                      <Icon className={`${action.color} w-5 h-5 mr-3`} />
                      <span className="font-medium text-gray-900">{action.title}</span>
                    </div>
                    <span className="text-gray-400">→</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-gray-200">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado del Sistema</h3>
            <div className="space-y-4">
              {systemStatus.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item.name}</span>
                  <div className="flex items-center">
                    <div className={`w-2 h-2 ${item.dotColor} rounded-full mr-2`}></div>
                    <span className={`text-sm font-medium ${item.color}`}>{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
