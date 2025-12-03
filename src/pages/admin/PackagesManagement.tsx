import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { formatPrice } from "@/lib/supabase-helpers";
import { validatePrice, validateRequired } from "@/lib/validations";

const PackagesManagement = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [packageToDelete, setPackageToDelete] = useState<any>(null);
  const [editingPackage, setEditingPackage] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    destination_id: "",
    duration_days: 1,
    base_price: 0,
    is_customizable: true,
    is_active: true,
  });

  const { data: packages, isLoading } = useQuery({
    queryKey: ["admin-packages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("*, destinations(name, city, country)")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const { data: destinations } = useQuery({
    queryKey: ["destinations-for-packages"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("id, name, city, country")
        .eq("is_active", true)
        .order("name");

      if (error) throw error;
      return data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const { error } = await supabase.from("packages").insert(data);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-packages"] });
      toast({ title: "Paquete creado exitosamente" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const { error } = await supabase
        .from("packages")
        .update(data)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-packages"] });
      toast({ title: "Paquete actualizado exitosamente" });
      setIsDialogOpen(false);
      setEditingPackage(null);
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async ({ id, permanent }: { id: string; permanent: boolean }) => {
      if (permanent) {
        const { error } = await supabase
          .from("packages")
          .delete()
          .eq("id", id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("packages")
          .update({ is_active: false })
          .eq("id", id);
        if (error) throw error;
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-packages"] });
      toast({ 
        title: variables.permanent ? "Paquete eliminado permanentemente" : "Paquete desactivado" 
      });
      setIsDeleteDialogOpen(false);
      setPackageToDelete(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDeleteClick = (pkg: any) => {
    setPackageToDelete(pkg);
    setIsDeleteDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      destination_id: "",
      duration_days: 1,
      base_price: 0,
      is_customizable: true,
      is_active: true,
    });
    setEditingPackage(null);
  };

  const handleEdit = (pkg: any) => {
    setEditingPackage(pkg);
    setFormData({
      name: pkg.name,
      description: pkg.description || "",
      destination_id: pkg.destination_id,
      duration_days: pkg.duration_days,
      base_price: pkg.base_price,
      is_customizable: pkg.is_customizable,
      is_active: pkg.is_active,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    const nameValidation = validateRequired(formData.name, "Nombre");
    const destinationValidation = validateRequired(
      formData.destination_id,
      "Destino"
    );
    const priceValidation = validatePrice(formData.base_price);
    const durationValidation =
      formData.duration_days < 1
        ? { isValid: false, errors: ["La duración debe ser al menos 1 día"] }
        : { isValid: true, errors: [] };

    const allErrors = [
      ...nameValidation.errors,
      ...destinationValidation.errors,
      ...priceValidation.errors,
      ...durationValidation.errors,
    ];

    if (allErrors.length > 0) {
      toast({
        title: "Error de validación",
        description: allErrors[0],
        variant: "destructive",
      });
      return;
    }

    if (editingPackage) {
      updateMutation.mutate({ id: editingPackage.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Cargando paquetes...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Gestión de Paquetes</h1>
          <p className="text-muted-foreground">
            Administra los paquetes turísticos
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                resetForm();
                setIsDialogOpen(true);
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Paquete
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPackage ? "Editar Paquete" : "Nuevo Paquete"}
              </DialogTitle>
              <DialogDescription>
                {editingPackage
                  ? "Modifica la información del paquete"
                  : "Crea un nuevo paquete turístico"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Nombre del Paquete</Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  placeholder="Ej: Paquete Todo Incluido Cancún"
                />
              </div>
              <div className="space-y-2">
                <Label>Destino</Label>
                <Select
                  value={formData.destination_id}
                  onValueChange={(value) =>
                    setFormData({ ...formData, destination_id: value })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un destino" />
                  </SelectTrigger>
                  <SelectContent>
                    {destinations?.map((dest) => (
                      <SelectItem key={dest.id} value={dest.id}>
                        {dest.name} - {dest.city}, {dest.country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  placeholder="Describe el paquete turístico..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Duración (días)</Label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.duration_days}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        duration_days: parseInt(e.target.value) || 1,
                      })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Precio Base</Label>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.base_price}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        base_price: parseFloat(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="customizable"
                  checked={formData.is_customizable}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_customizable: !!checked })
                  }
                />
                <Label htmlFor="customizable">Personalizable</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_active: !!checked })
                  }
                />
                <Label htmlFor="active">Activo</Label>
              </div>
              <Button 
                type="submit" 
                className="w-full"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {editingPackage ? "Actualizando..." : "Creando..."}
                  </>
                ) : (
                  editingPackage ? "Actualizar" : "Crear"
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Destino</TableHead>
              <TableHead>Duración</TableHead>
              <TableHead>Precio Base</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {packages?.map((pkg: any) => (
              <TableRow key={pkg.id}>
                <TableCell className="font-medium">{pkg.name}</TableCell>
                <TableCell>
                  {pkg.destinations?.name || "-"}
                  {pkg.destinations && (
                    <span className="text-sm text-muted-foreground block">
                      {pkg.destinations.city}, {pkg.destinations.country}
                    </span>
                  )}
                </TableCell>
                <TableCell>{pkg.duration_days} días</TableCell>
                <TableCell>{formatPrice(pkg.base_price)}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <Badge variant={pkg.is_active ? "default" : "secondary"}>
                      {pkg.is_active ? "Activo" : "Inactivo"}
                    </Badge>
                    {pkg.is_customizable && (
                      <Badge variant="outline" className="text-xs">
                        Personalizable
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  {format(new Date(pkg.created_at), "PPP", { locale: es })}
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(pkg)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteClick(pkg)}
                      disabled={deleteMutation.isPending}
                    >
                      {deleteMutation.isPending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {packages?.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No hay paquetes registrados
          </div>
        )}
      </Card>

      {/* Dialog de confirmación de eliminación */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar paquete?</AlertDialogTitle>
            <AlertDialogDescription>
              {packageToDelete && (
                <>
                  Estás a punto de eliminar el paquete: <strong>{packageToDelete.name}</strong>
                  <br />
                  <br />
                  ¿Qué deseas hacer?
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel onClick={() => setPackageToDelete(null)}>
              Cancelar
            </AlertDialogCancel>
            <Button
              variant="outline"
              onClick={() => {
                if (packageToDelete) {
                  deleteMutation.mutate({ 
                    id: packageToDelete.id, 
                    permanent: false 
                  });
                }
              }}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Desactivar"
              )}
            </Button>
            <AlertDialogAction
              onClick={() => {
                if (packageToDelete) {
                  deleteMutation.mutate({ 
                    id: packageToDelete.id, 
                    permanent: true 
                  });
                }
              }}
              disabled={deleteMutation.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Eliminando...
                </>
              ) : (
                "Eliminar Permanentemente"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default PackagesManagement;
