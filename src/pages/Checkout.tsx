import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CreditCard, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { formatPrice } from "@/lib/supabase-helpers";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { sendBookingConfirmation } from "@/lib/email-service";
import { getCurrentUserProfile } from "@/lib/supabase-helpers";

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [specialRequests, setSpecialRequests] = useState("");

  const handlePayment = async () => {
    if (!user) {
      toast({
        title: "Error",
        description: "Debes iniciar sesión para realizar una reserva",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Create bookings for each item in cart
      const bookings = await Promise.all(
        items.map(async (item) => {
          const { data: booking, error } = await supabase
            .from("bookings")
            .insert({
              user_id: user.id,
              destination_id: item.destinationId,
              accommodation_id: item.accommodation.id,
              transport_id: item.transport?.id || null,
              start_date: format(item.startDate, "yyyy-MM-dd"),
              end_date: format(item.endDate, "yyyy-MM-dd"),
              num_travelers: item.numTravelers,
              total_price: item.totalPrice,
              status: "confirmada",
              payment_status: "pagado",
              special_requests: specialRequests || null,
            })
            .select()
            .single();

          if (error) throw error;

          // Add activities to booking
          if (item.activities.length > 0) {
            await supabase.from("booking_activities").insert(
              item.activities.map((activity) => ({
                booking_id: booking.id,
                activity_id: activity.id,
                quantity: 1,
              }))
            );
          }

          return booking;
        })
      );

      // Send confirmation emails
      const profile = await getCurrentUserProfile();
      if (profile?.email) {
        await Promise.all(
          bookings.map(async (booking: any) => {
            const item = items.find((i) => i.destinationId === booking.destination_id);
            if (item) {
              await sendBookingConfirmation(profile.email, {
                userName: profile.full_name,
                bookingId: booking.id,
                destinationName: item.destination.name,
                startDate: format(item.startDate, "PPP", { locale: es }),
                endDate: format(item.endDate, "PPP", { locale: es }),
                numTravelers: item.numTravelers,
                totalPrice: item.totalPrice,
                accommodation: item.accommodation.name,
                transport: item.transport?.name,
                activities: item.activities.map((a) => a.name),
              });
            }
          })
        );
      }

      toast({
        title: "¡Reserva confirmada!",
        description: "Tu reserva ha sido procesada exitosamente. Revisa tu correo para la confirmación.",
      });

      clearCart();
      navigate("/reservations");
    } catch (error: any) {
      toast({
        title: "Error al procesar reserva",
        description: error.message || "Ocurrió un error al procesar tu reserva",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-2xl font-bold mb-4">No hay items en el carrito</h1>
            <Button onClick={() => navigate("/destinations")}>
              Explorar Destinos
            </Button>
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
            className="space-y-8"
          >
            <h1 className="text-4xl font-bold">Finalizar Reserva</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Payment Form */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <CreditCard className="h-6 w-6" />
                    Información de Pago
                  </h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Número de Tarjeta</Label>
                        <Input placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="space-y-2">
                        <Label>CVV</Label>
                        <Input placeholder="123" type="password" maxLength={3} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Fecha de Expiración</Label>
                        <Input placeholder="MM/AA" />
                      </div>
                      <div className="space-y-2">
                        <Label>Nombre en la Tarjeta</Label>
                        <Input placeholder="Juan Pérez" />
                      </div>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        💳 Esta es una simulación de pago. No se procesará ningún cargo real.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Solicitudes Especiales</h2>
                  <Textarea
                    placeholder="Comparte cualquier solicitud especial o información adicional..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={4}
                  />
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-2xl font-bold mb-6">Resumen de Reserva</h2>
                  <div className="space-y-4 mb-6">
                    {items.map((item, index) => (
                      <div key={index} className="border-b pb-4 last:border-0">
                        <h3 className="font-semibold mb-1">{item.destination.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {item.numTravelers} viajero{item.numTravelers !== 1 ? "s" : ""}
                        </p>
                        <p className="text-lg font-bold text-primary mt-2">
                          {formatPrice(item.totalPrice)}
                        </p>
                      </div>
                    ))}
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-2xl font-bold text-primary">
                          {formatPrice(total)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    className="w-full bg-gradient-hero hover:opacity-90"
                    size="lg"
                    onClick={handlePayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      "Procesando..."
                    ) : (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Confirmar Reserva
                      </>
                    )}
                  </Button>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

