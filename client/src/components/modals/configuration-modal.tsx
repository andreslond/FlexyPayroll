import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  insertPayrollRuleSchema,
  insertWorkScheduleSchema,
  insertSpecialRuleSchema,
  type InsertPayrollRule,
  type InsertWorkSchedule,
  type InsertSpecialRule,
  type PayrollRule,
  type WorkSchedule,
  type SpecialRule,
} from "@shared/schema";
import { z } from "zod";

interface ConfigurationModalProps {
  open: boolean;
  onClose: () => void;
  type: "payroll-rule" | "work-schedule" | "special-rule";
  editingItem?: PayrollRule | WorkSchedule | SpecialRule | null;
}

export default function ConfigurationModal({
  open,
  onClose,
  type,
  editingItem,
}: ConfigurationModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Define schemas and default values based on type
  const getSchemaAndDefaults = () => {
    switch (type) {
      case "payroll-rule":
        return {
          schema: insertPayrollRuleSchema,
          defaults: {
            position: "",
            baseRate: "",
            overtimePercentage: "",
            description: "",
          } as InsertPayrollRule,
          title: "Regla de Pago",
        };
      case "work-schedule":
        return {
          schema: insertWorkScheduleSchema,
          defaults: {
            name: "",
            startTime: "",
            endTime: "",
            maxHours: "",
            surchargePercentage: "0",
          } as InsertWorkSchedule,
          title: "Jornada Laboral",
        };
      case "special-rule":
        return {
          schema: insertSpecialRuleSchema,
          defaults: {
            name: "",
            description: "",
            surchargePercentage: "",
            applicableOn: null,
          } as InsertSpecialRule,
          title: "Regla Especial",
        };
      default:
        throw new Error("Invalid configuration type");
    }
  };

  const { schema, defaults, title } = getSchemaAndDefaults();

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaults,
  });

  // Reset form when modal opens/closes or type changes
  useEffect(() => {
    if (open) {
      if (editingItem) {
        // Populate form with editing item data
        const formData = { ...editingItem };
        delete (formData as any).id;
        delete (formData as any).isActive;
        delete (formData as any).createdAt;
        delete (formData as any).createdBy;
        form.reset(formData);
      } else {
        form.reset(defaults);
      }
    }
  }, [open, editingItem, type, form, defaults]);

  // API endpoints based on type
  const getEndpoint = () => {
    switch (type) {
      case "payroll-rule":
        return "/api/payroll-rules";
      case "work-schedule":
        return "/api/work-schedules";
      case "special-rule":
        return "/api/special-rules";
    }
  };

  // Query keys for cache invalidation
  const getQueryKey = () => {
    switch (type) {
      case "payroll-rule":
        return ["/api/payroll-rules"];
      case "work-schedule":
        return ["/api/work-schedules"];
      case "special-rule":
        return ["/api/special-rules"];
    }
  };

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", getEndpoint(), data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getQueryKey() });
      toast({
        title: `${title} creada`,
        description: `La ${title.toLowerCase()} ha sido creada correctamente`,
      });
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `No se pudo crear la ${title.toLowerCase()}`,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("PUT", `${getEndpoint()}/${(editingItem as any)?.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getQueryKey() });
      toast({
        title: `${title} actualizada`,
        description: `La ${title.toLowerCase()} ha sido actualizada correctamente`,
      });
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `No se pudo actualizar la ${title.toLowerCase()}`,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    if (editingItem) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
        <DialogHeader className="border-b border-gray-200 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              {editingItem ? `Editar ${title}` : `Nueva ${title}`}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-6">
            {type === "payroll-rule" && (
              <>
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Posición/Cargo</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Ej: Mesero, Cocinero" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="baseRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tarifa Base (COP)</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" placeholder="15000" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="overtimePercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recargo Horas Extra (%)</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" placeholder="125" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={3}
                          placeholder="Descripción opcional de la regla"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {type === "work-schedule" && (
              <>
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre de la Jornada</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Ej: Jornada Diurna, Jornada Nocturna" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hora de Inicio</FormLabel>
                        <FormControl>
                          <Input {...field} type="time" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hora de Fin</FormLabel>
                        <FormControl>
                          <Input {...field} type="time" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="maxHours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Horas Máximas</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" step="0.5" placeholder="8" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="surchargePercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Recargo (%)</FormLabel>
                        <FormControl>
                          <Input {...field} type="number" placeholder="0" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </>
            )}

            {type === "special-rule" && (
              <>
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre de la Regla</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Ej: Recargo Dominical, Recargo Festivo" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={3}
                          placeholder="Describe cuándo y cómo se aplica esta regla"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="surchargePercentage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Porcentaje de Recargo (%)</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" placeholder="75" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            <div className="border-t border-gray-200 pt-6 flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={handleClose} disabled={isPending}>
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isPending
                  ? "Guardando..."
                  : editingItem
                  ? `Actualizar ${title}`
                  : `Guardar ${title}`}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
