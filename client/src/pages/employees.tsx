import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, History } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Employee, InsertEmployee } from "@shared/schema";

export default function Employees() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState<Partial<InsertEmployee>>({
    name: "",
    position: "",
    paymentType: "hourly",
    hourlyRate: "",
    fixedSalary: "",
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: employees = [], isLoading } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertEmployee) => {
      const response = await apiRequest("POST", "/api/employees", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setDialogOpen(false);
      resetForm();
      toast({
        title: "Empleado creado",
        description: "El empleado ha sido registrado correctamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo crear el empleado",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertEmployee> }) => {
      const response = await apiRequest("PUT", `/api/employees/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setDialogOpen(false);
      resetForm();
      toast({
        title: "Empleado actualizado",
        description: "Los datos del empleado han sido actualizados",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo actualizar el empleado",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      name: "",
      position: "",
      paymentType: "hourly",
      hourlyRate: "",
      fixedSalary: "",
    });
    setEditingEmployee(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEditDialog = (employee: Employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      position: employee.position,
      paymentType: employee.paymentType,
      hourlyRate: employee.hourlyRate || "",
      fixedSalary: employee.fixedSalary || "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.position || !formData.paymentType) {
      toast({
        title: "Campos requeridos",
        description: "Por favor completa todos los campos obligatorios",
        variant: "destructive",
      });
      return;
    }

    if (formData.paymentType === "hourly" && !formData.hourlyRate) {
      toast({
        title: "Tarifa requerida",
        description: "Por favor ingresa la tarifa por hora",
        variant: "destructive",
      });
      return;
    }

    if (formData.paymentType === "fixed" && !formData.fixedSalary) {
      toast({
        title: "Salario requerido",
        description: "Por favor ingresa el salario fijo",
        variant: "destructive",
      });
      return;
    }

    const employeeData: InsertEmployee = {
      name: formData.name!,
      position: formData.position!,
      paymentType: formData.paymentType!,
      hourlyRate: formData.paymentType === "hourly" ? formData.hourlyRate : null,
      fixedSalary: formData.paymentType === "fixed" ? formData.fixedSalary : null,
    };

    if (editingEmployee) {
      updateMutation.mutate({ id: editingEmployee.id, data: employeeData });
    } else {
      createMutation.mutate(employeeData);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Gestión de Empleados</h2>
          <p className="text-gray-600">Administra la información de empleados y sus configuraciones de pago</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-32 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Gestión de Empleados</h2>
          <p className="text-gray-600">Administra la información de empleados y sus configuraciones de pago</p>
        </div>
        <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Empleado
        </Button>
      </div>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <Card key={employee.id} className="border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-lg font-medium">
                    {employee.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
                  <p className="text-sm text-gray-500">{employee.position}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {employee.paymentType === "hourly" ? "Tarifa por Hora:" : "Salario Fijo:"}
                  </span>
                  <span className="font-medium">
                    {employee.paymentType === "hourly" 
                      ? `$${employee.hourlyRate}`
                      : `$${employee.fixedSalary}`
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tipo de Pago:</span>
                  <span className="font-medium">
                    {employee.paymentType === "hourly" ? "Por Horas" : "Fijo Mensual"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estado:</span>
                  <Badge variant={employee.isActive ? "default" : "secondary"}>
                    {employee.isActive ? "Activo" : "Inactivo"}
                  </Badge>
                </div>
              </div>
              <div className="flex space-x-2 mt-4">
                <Button 
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-sm"
                  onClick={() => openEditDialog(employee)}
                >
                  <Edit className="w-3 h-3 mr-1" />
                  Editar
                </Button>
                <Button variant="outline" className="text-sm">
                  <History className="w-3 h-3 mr-1" />
                  Historial
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {employees.length === 0 && (
        <Card className="border border-gray-200">
          <CardContent className="p-12 text-center">
            <p className="text-gray-500 mb-4">No hay empleados registrados</p>
            <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Agregar Primer Empleado
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Employee Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingEmployee ? "Editar Empleado" : "Nuevo Empleado"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nombre Completo</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Juan Pérez"
                  required
                />
              </div>
              <div>
                <Label htmlFor="position">Posición/Cargo</Label>
                <Input
                  id="position"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  placeholder="Mesero, Cocinero, etc."
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="paymentType">Tipo de Pago</Label>
              <Select 
                value={formData.paymentType} 
                onValueChange={(value) => setFormData({ ...formData, paymentType: value as "hourly" | "fixed" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Por Horas</SelectItem>
                  <SelectItem value="fixed">Salario Fijo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.paymentType === "hourly" && (
              <div>
                <Label htmlFor="hourlyRate">Tarifa por Hora (COP)</Label>
                <Input
                  id="hourlyRate"
                  type="number"
                  value={formData.hourlyRate}
                  onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                  placeholder="15000"
                  required={formData.paymentType === "hourly"}
                />
              </div>
            )}

            {formData.paymentType === "fixed" && (
              <div>
                <Label htmlFor="fixedSalary">Salario Fijo Mensual (COP)</Label>
                <Input
                  id="fixedSalary"
                  type="number"
                  value={formData.fixedSalary}
                  onChange={(e) => setFormData({ ...formData, fixedSalary: e.target.value })}
                  placeholder="2500000"
                  required={formData.paymentType === "fixed"}
                />
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={createMutation.isPending || updateMutation.isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {(createMutation.isPending || updateMutation.isPending) 
                  ? "Guardando..." 
                  : (editingEmployee ? "Actualizar" : "Crear") + " Empleado"
                }
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
