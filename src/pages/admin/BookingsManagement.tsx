import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar, MapPin, Users, Star, Eye } from "lucide-react";
import { formatPrice } from "@/lib/supabase-helpers";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const BookingsManagement = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  const { data: bookings, isLoading } = useQuery({
    queryKey: ["admin-bookings", statusFilter],
    queryFn: async () => {
      let query = supabase
        .from("bookings")
        .select(
          `
          *,
          profiles(full_name, email),
          destinations(name, city, country, image_url),
          accommodations(name, type),
          transports(name, type),
          packages(name),
          booking_activities(
            activities(name, type)
          )
        `
        )
        .order("created_at", { ascending: false });

      if (statusFilter !== "all") {
        query = query.eq("status", statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "pendiente" | "confirmada" | "cancelada" | "completada";
    }) => {
      const { error } = await supabase
        .from("bookings")
        .update({ status })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      toast({ title: "Estado actualizado exitosamente" });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<
      string,
      "default" | "secondary" | "destructive" | "outline"
    > = {
      confirmada: "default",
      pendiente: "secondary",
      cancelada: "destructive",
      completada: "outline",
    };
    return (
      <Badge variant={variants[status] || "default"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getPaymentStatusBadge = (status: string) => {
    const variants: Record<
      string,
      "default" | "secondary" | "destructive" | "outline"
    > = {
      pagado: "default",
      pendiente: "secondary",
      reembolsado: "destructive",
    };
    return (
      <Badge variant={variants[status] || "secondary"} className="ml-2">
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (isLoading) {
    return <div className="text-center py-12">Cargando reservas...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Gestión de Reservas</h1>
          <p className="text-muted-foreground">
            Ver y administrar todas las reservas de los viajeros
          </p>
        </div>
        <div className="flex gap-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las reservas</SelectItem>
              <SelectItem value="pendiente">Pendientes</SelectItem>
              <SelectItem value="confirmada">Confirmadas</SelectItem>
              <SelectItem value="completada">Completadas</SelectItem>
              <SelectItem value="cancelada">Canceladas</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Viajero</TableHead>
              <TableHead>Destino</TableHead>
              <TableHead>Fechas</TableHead>
              <TableHead>Viajeros</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Pago</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings?.map((booking: any) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">
                  {booking.profiles?.full_name || "Usuario"}
                  <div className="text-sm text-muted-foreground">
                    {booking.profiles?.email}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {booking.destinations?.image_url && (
                      <img
                        src={booking.destinations.image_url}
                        alt={booking.destinations.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}
                    <div>
                      <div className="font-medium">
                        {booking.destinations?.name || "-"}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {booking.destinations?.city}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div>
                        {format(new Date(booking.start_date), "dd/MM/yyyy", {
                          locale: es,
                        })}
                      </div>
                      <div className="text-muted-foreground">
                        {format(new Date(booking.end_date), "dd/MM/yyyy", {
                          locale: es,
                        })}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    {booking.num_travelers}
                  </div>
                </TableCell>
                <TableCell className="font-semibold">
                  {formatPrice(booking.total_price)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    {getStatusBadge(booking.status)}
                    <Select
                      value={booking.status}
                      onValueChange={(value: any) =>
                        updateStatusMutation.mutate({
                          id: booking.id,
                          status: value,
                        })
                      }
                    >
                      <SelectTrigger className="w-[140px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                        <SelectItem value="confirmada">Confirmada</SelectItem>
                        <SelectItem value="completada">Completada</SelectItem>
                        <SelectItem value="cancelada">Cancelada</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TableCell>
                <TableCell>{getPaymentStatusBadge(booking.payment_status)}</TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedBooking(booking);
                      setDetailDialogOpen(true);
                    }}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Detalles
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {bookings?.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No hay reservas {statusFilter !== "all" ? `con estado "${statusFilter}"` : ""}
          </div>
        )}
      </Card>

      {/* Dialog de Detalles */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detalles de la Reserva</DialogTitle>
            <DialogDescription>
              Información completa de la reserva
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-6 mt-4">
              {/* Información del Viajero */}
              <div>
                <h3 className="font-semibold mb-2">Viajero</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-medium">{selectedBooking.profiles?.full_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedBooking.profiles?.email}
                  </p>
                </div>
              </div>

              {/* Información del Destino */}
              <div>
                <h3 className="font-semibold mb-2">Destino</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-medium">{selectedBooking.destinations?.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {selectedBooking.destinations?.city},{" "}
                    {selectedBooking.destinations?.country}
                  </p>
                </div>
              </div>

              {/* Fechas y Viajeros */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Fechas</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div>
                          <span className="text-sm text-muted-foreground">Inicio: </span>
                          {format(new Date(selectedBooking.start_date), "PPP", {
                            locale: es,
                          })}
                        </div>
                        <div>
                          <span className="text-sm text-muted-foreground">Fin: </span>
                          {format(new Date(selectedBooking.end_date), "PPP", {
                            locale: es,
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Viajeros</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      {selectedBooking.num_travelers} persona
                      {selectedBooking.num_travelers !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
              </div>

              {/* Servicios */}
              <div>
                <h3 className="font-semibold mb-2">Servicios Incluidos</h3>
                <div className="space-y-2">
                  {selectedBooking.accommodations && (
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-medium">Hospedaje</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedBooking.accommodations.name} (
                        {selectedBooking.accommodations.type})
                      </p>
                    </div>
                  )}
                  {selectedBooking.transports && (
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="font-medium">Transporte</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedBooking.transports.name} (
                        {selectedBooking.transports.type})
                      </p>
                    </div>
                  )}
                  {selectedBooking.booking_activities &&
                    selectedBooking.booking_activities.length > 0 && (
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="font-medium">Actividades</p>
                        <div className="text-sm text-muted-foreground">
                          {selectedBooking.booking_activities
                            .map((ba: any) => ba.activities.name)
                            .join(", ")}
                        </div>
                      </div>
                    )}
                </div>
              </div>

              {/* Solicitudes Especiales */}
              {selectedBooking.special_requests && (
                <div>
                  <h3 className="font-semibold mb-2">Solicitudes Especiales</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm">{selectedBooking.special_requests}</p>
                  </div>
                </div>
              )}

              {/* Total y Estados */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">Total Pagado</h3>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      {formatPrice(selectedBooking.total_price)}
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Estados</h3>
                  <div className="bg-muted p-4 rounded-lg space-y-2">
                    <div>Estado: {getStatusBadge(selectedBooking.status)}</div>
                    <div>
                      Pago: {getPaymentStatusBadge(selectedBooking.payment_status)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fecha de Creación */}
              <div>
                <p className="text-sm text-muted-foreground">
                  Reserva creada el{" "}
                  {format(new Date(selectedBooking.created_at), "PPP 'a las' HH:mm", {
                    locale: es,
                  })}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BookingsManagement;



