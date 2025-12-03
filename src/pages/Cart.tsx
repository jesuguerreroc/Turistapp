import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/supabase-helpers";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Cart = () => {
  const { items, removeFromCart, clearCart, total } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Carrito vacío",
        description: "Agrega al menos un paquete al carrito",
        variant: "destructive",
      });
      return;
    }
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="container mx-auto max-w-4xl">
            <Card className="p-12 text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Tu carrito está vacío</h2>
              <p className="text-muted-foreground mb-6">
                Explora nuestros destinos y personaliza tu paquete perfecto
              </p>
              <Button
                onClick={() => navigate("/destinations")}
                className="bg-gradient-hero hover:opacity-90"
              >
                Explorar Destinos
              </Button>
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
            <div className="flex justify-between items-center">
              <h1 className="text-4xl font-bold">Carrito de Compras</h1>
              <Button variant="outline" onClick={clearCart}>
                Vaciar Carrito
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">
                          {item.destination.name}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {item.destination.city}, {item.destination.country}
                        </p>

                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-semibold">Fechas: </span>
                            {format(item.startDate, "PPP", { locale: es })} -{" "}
                            {format(item.endDate, "PPP", { locale: es })}
                          </div>
                          <div>
                            <span className="font-semibold">Viajeros: </span>
                            {item.numTravelers}
                          </div>
                          <div>
                            <span className="font-semibold">Hospedaje: </span>
                            {item.accommodation.name}
                          </div>
                          {item.transport && (
                            <div>
                              <span className="font-semibold">Transporte: </span>
                              {item.transport.name}
                            </div>
                          )}
                          {item.activities.length > 0 && (
                            <div>
                              <span className="font-semibold">Actividades: </span>
                              {item.activities.map((a) => a.name).join(", ")}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">
                            {formatPrice(item.totalPrice)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {items.length} paquete{items.length !== 1 ? "s" : ""}
                      </span>
                      <span className="font-semibold">{formatPrice(total)}</span>
                    </div>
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
                    onClick={handleCheckout}
                  >
                    Proceder al Pago
                    <ArrowRight className="ml-2 h-4 w-4" />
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

export default Cart;



