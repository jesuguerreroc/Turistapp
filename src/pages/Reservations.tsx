import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Star } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { formatPrice } from "@/lib/supabase-helpers";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Reservations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const { data: bookings, refetch } = useQuery({
    queryKey: ["bookings", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select(
          `
          *,
          destinations(name, city, country, image_url),
          accommodations(name, type),
          transports(name, type),
          booking_activities(
            activities(name, type)
          )
        `
        )
        .eq("user_id", user?.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const handleSubmitReview = async () => {
    if (!selectedBooking || !user) return;

    const booking = bookings?.find((b) => b.id === selectedBooking);
    if (!booking) return;

    try {
      const { error } = await supabase.from("reviews").insert({
        user_id: user.id,
        booking_id: selectedBooking,
        destination_id: booking.destination_id,
        rating,
        comment: comment || null,
      });

      if (error) throw error;

      toast({
        title: "¡Reseña enviada!",
        description: "Gracias por tu retroalimentación",
      });

      setReviewDialogOpen(false);
      setSelectedBooking(null);
      setRating(5);
      setComment("");
      refetch();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "No se pudo enviar la reseña",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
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

  if (!bookings || bookings.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <Card className="p-12 text-center">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">No tienes reservas</h2>
              <p className="text-muted-foreground mb-6">
                Explora nuestros destinos y crea tu primera reserva
              </p>
              <Link to="/destinations">
                <Button className="bg-gradient-hero hover:opacity-90">
                  Explorar Destinos
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="text-4xl font-bold">Mis Reservas</h1>

            <div className="space-y-4">
              {bookings.map((booking: any) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {booking.destinations?.image_url && (
                      <img
                        src={booking.destinations.image_url}
                        alt={booking.destinations.name}
                        className="w-full md:w-48 h-48 object-cover rounded-lg"
                      />
                    )}
                    <div className="flex-1 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-2xl font-bold mb-2">
                            {booking.destinations?.name}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground mb-2">
                            <MapPin className="h-4 w-4" />
                            <span>
                              {booking.destinations?.city},{" "}
                              {booking.destinations?.country}
                            </span>
                          </div>
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {format(new Date(booking.start_date), "PPP", { locale: es })} -{" "}
                            {format(new Date(booking.end_date), "PPP", { locale: es })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{booking.num_travelers} viajero{booking.num_travelers !== 1 ? "s" : ""}</span>
                        </div>
                        <div>
                          <span className="font-semibold">Hospedaje: </span>
                          {booking.accommodations?.name} ({booking.accommodations?.type})
                        </div>
                        {booking.transports && (
                          <div>
                            <span className="font-semibold">Transporte: </span>
                            {booking.transports.name} ({booking.transports.type})
                          </div>
                        )}
                        {booking.booking_activities &&
                          booking.booking_activities.length > 0 && (
                            <div className="md:col-span-2">
                              <span className="font-semibold">Actividades: </span>
                              {booking.booking_activities
                                .map((ba: any) => ba.activities.name)
                                .join(", ")}
                            </div>
                          )}
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t">
                        <div>
                          <p className="text-sm text-muted-foreground">Total pagado</p>
                          <p className="text-2xl font-bold text-primary">
                            {formatPrice(booking.total_price)}
                          </p>
                        </div>
                        {booking.status === "completada" && (
                          <Dialog
                            open={reviewDialogOpen && selectedBooking === booking.id}
                            onOpenChange={(open) => {
                              setReviewDialogOpen(open);
                              if (!open) {
                                setSelectedBooking(null);
                                setRating(5);
                                setComment("");
                              }
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                onClick={() => {
                                  setSelectedBooking(booking.id);
                                  setReviewDialogOpen(true);
                                }}
                              >
                                <Star className="mr-2 h-4 w-4" />
                                Dejar Reseña
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Dejar Reseña</DialogTitle>
                                <DialogDescription>
                                  Comparte tu experiencia en {booking.destinations?.name}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                  <Label>Calificación</Label>
                                  <StarRating
                                    rating={rating}
                                    onRatingChange={setRating}
                                    size="lg"
                                    readonly={false}
                                    showNumber={true}
                                  />
                                  <p className="text-sm text-muted-foreground">
                                    Haz clic en las estrellas para calificar
                                  </p>
                                </div>
                                <div className="space-y-2">
                                  <Label>Comentario (opcional)</Label>
                                  <Textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="Comparte tu experiencia..."
                                    rows={4}
                                  />
                                </div>
                                <Button
                                  className="w-full bg-gradient-hero hover:opacity-90"
                                  onClick={handleSubmitReview}
                                >
                                  Enviar Reseña
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;

