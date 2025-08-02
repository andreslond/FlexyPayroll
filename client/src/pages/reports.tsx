import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

export default function Reports() {
  const reportTypes = [
    {
      title: "Reporte de Nómina",
      description: "Resumen completo de pagos por período",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Horas Trabajadas",
      description: "Análisis de horas por empleado y período",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Costos Laborales",
      description: "Análisis de costos y recargos aplicados",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
  ];

  const handleGenerateReport = (reportType: string) => {
    // Implement report generation logic
    console.log(`Generating ${reportType} report`);
  };

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Reportes y Análisis</h2>
        <p className="text-gray-600">Informes detallados sobre nóminas y rendimiento</p>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((report, index) => {
          const Icon = report.icon;
          return (
            <Card 
              key={index} 
              className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 ${report.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`${report.color} w-6 h-6`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{report.description}</p>
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleGenerateReport(report.title)}
                >
                  Generar Reporte
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Stats or Recent Reports could go here */}
      <Card className="border border-gray-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reportes Recientes</h3>
          <div className="text-center py-8">
            <p className="text-gray-500">No hay reportes generados recientemente</p>
            <p className="text-sm text-gray-400 mt-2">Los reportes generados aparecerán aquí</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
