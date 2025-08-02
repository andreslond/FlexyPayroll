import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Archive } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ConfigurationModal from "@/components/modals/configuration-modal";
import type { PayrollRule, WorkSchedule, SpecialRule } from "@shared/schema";

export default function Configuration() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"payroll-rule" | "work-schedule" | "special-rule">("payroll-rule");
  const [editingItem, setEditingItem] = useState<any>(null);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: payrollRules = [] } = useQuery<PayrollRule[]>({
    queryKey: ["/api/payroll-rules"],
  });

  const { data: workSchedules = [] } = useQuery<WorkSchedule[]>({
    queryKey: ["/api/work-schedules"],
  });

  const { data: specialRules = [] } = useQuery<SpecialRule[]>({
    queryKey: ["/api/special-rules"],
  });

  const deactivateRuleMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("PUT", `/api/payroll-rules/${id}/deactivate`, {});
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/payroll-rules"] });
      toast({
        title: "Regla desactivada",
        description: "La regla de pago ha sido desactivada correctamente",
      });
    },
  });

  const openModal = (type: typeof modalType, item?: any) => {
    setModalType(type);
    setEditingItem(item || null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Configuración de Nóminas</h2>
        <p className="text-gray-600">Define las reglas de cálculo y parámetros del sistema</p>
      </div>

      {/* Payroll Rules Configuration */}
      <Card className="border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <CardTitle className="text-lg font-semibold">Reglas de Pago por Hora</CardTitle>
          <Button onClick={() => openModal("payroll-rule")} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Regla
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Posición</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarifa Base</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Horas Extra %</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Creación</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {payrollRules.map((rule) => (
                  <tr key={rule.id}>
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{rule.position}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">${rule.baseRate}/h</td>
                    <td className="px-4 py-4 text-sm text-gray-900">{rule.overtimePercentage}%</td>
                    <td className="px-4 py-4">
                      <Badge variant={rule.isActive ? "default" : "secondary"}>
                        {rule.isActive ? "Activo" : "Inactivo"}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {new Date(rule.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 mr-3">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700"
                        onClick={() => deactivateRuleMutation.mutate(rule.id)}
                        disabled={!rule.isActive}
                      >
                        <Archive className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Work Schedules Configuration */}
      <Card className="border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <CardTitle className="text-lg font-semibold">Jornadas Laborales</CardTitle>
          <Button onClick={() => openModal("work-schedule")} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Jornada
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workSchedules.map((schedule) => (
              <div key={schedule.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{schedule.name}</h4>
                  <Badge variant={schedule.isActive ? "default" : "secondary"}>
                    {schedule.isActive ? "Activa" : "Inactiva"}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Hora Inicio:</span>
                    <span className="font-medium">{schedule.startTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hora Fin:</span>
                    <span className="font-medium">{schedule.endTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Horas Máximas:</span>
                    <span className="font-medium">{schedule.maxHours}h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recargo:</span>
                    <span className={`font-medium ${parseFloat(schedule.surchargePercentage) > 0 ? 'text-orange-600' : ''}`}>
                      {schedule.surchargePercentage}%
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 text-sm">
                    <Edit className="w-3 h-3 mr-1" />Editar
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 text-sm">
                    <Archive className="w-3 h-3 mr-1" />Archivar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Special Rules Configuration */}
      <Card className="border border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <CardTitle className="text-lg font-semibold">Reglas Especiales</CardTitle>
          <Button onClick={() => openModal("special-rule")} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Regla
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {specialRules.map((rule) => (
              <div key={rule.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{rule.name}</h4>
                  <p className="text-sm text-gray-600">{rule.description}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`text-sm font-medium ${
                    parseFloat(rule.surchargePercentage) >= 100 ? 'text-red-600' : 
                    parseFloat(rule.surchargePercentage) >= 50 ? 'text-orange-600' : 'text-yellow-600'
                  }`}>
                    +{rule.surchargePercentage}%
                  </span>
                  <Badge variant={rule.isActive ? "default" : "secondary"}>
                    {rule.isActive ? "Activa" : "Inactiva"}
                  </Badge>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Archive className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <ConfigurationModal
        open={modalOpen}
        onClose={closeModal}
        type={modalType}
        editingItem={editingItem}
      />
    </div>
  );
}
