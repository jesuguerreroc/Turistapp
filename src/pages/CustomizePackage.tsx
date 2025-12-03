import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { CalendarIcon, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { formatPrice, calculateNights, calculatePackagePrice } from "@/lib/supabase-helpers";
import {
  validateBookingDates,
  validateNumTravelers,
} from "@/lib/validations";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

const CustomizePackage = () => {
  const { destinationId } = useParams<{ destinationId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Verificar autenticación al cargar
  useEffect(() => {
    if (!user) {
      setAuthModalOpen(true);
    }
  }, [user]);

  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [numTravelers, setNumTravelers] = useState(1);
  const [selectedAccommodation, setSelectedAccommodation] = useState<string | null>(null);
  const [selectedTransport, setSelectedTransport] = useState<string | null>(null);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);

  const { data: destination } = useQuery({
    queryKey: ["destination", destinationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("id", destinationId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!destinationId,
  });

  const { data: accommodations } = useQuery({
    queryKey: ["accommodations", destinationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("accommodations")
        .select("*")
        .eq("destination_id", destinationId)
        .eq("is_available", true);

      if (error) throw error;
      return data;
    },
    enabled: !!destinationId,
  });

  const { data: transports } = useQuery({
    queryKey: ["transports", destinationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("transports")
        .select("*")
        .eq("destination_id", destinationId)
        .eq("is_available", true);

      if (error) throw error;
      return data;
    },
    enabled: !!destinationId,
  });

  const { data: activities } = useQuery({
    queryKey: ["activities", destinationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("activities")
        .select("*")
        .eq("destination_id", destinationId)
        .eq("is_available", true);

      if (error) throw error;
      return data;
    },
    enabled: !!destinationId,
  });

  const numNights = startDate && endDate ? calculateNights(startDate, endDate) : 0;

  const selectedAccommodationData = accommodations?.find(
    (acc) => acc.id === selectedAccommodation
  );
  const selectedTransportData = transports?.find((t) => t.id === selectedTransport);
  const selectedActivitiesData = activities?.filter((a) =>
    selectedActivities.includes(a.id)
  );

  const accommodationPrice = selectedAccommodationData
    ? selectedAccommodationData.price_per_night * numNights * numTravelers
    : 0;
  const transportPrice = selectedTransportData
    ? selectedTransportData.price * numTravelers
    : 0;
  const activitiesPrice =
    selectedActivitiesData?.reduce((sum, a) => sum + a.price, 0) * numTravelers || 0;

  const totalPrice = calculatePackagePrice(
    0, // base price
    selectedAccommodationData?.price_per_night || null,
    selectedTransportData?.price || null,
    selectedActivitiesData?.reduce((sum, a) => sum + a.price, 0) || 0,
    numNights,
    numTravelers
  );

  const handleAddToCart = () => {
    // Verificar autenticación
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    // Validaciones completas
    if (!startDate || !endDate) {
      toast({
        title: "Error",
        description: "Por favor selecciona las fechas de viaje",
        variant: "destructive",
      });
      return;
    }

    const datesValidation = validateBookingDates(startDate, endDate);
    if (!datesValidation.isValid) {
      toast({
        title: "Error de fechas",
        description: datesValidation.errors[0],
        variant: "destructive",
      });
      return;
    }

    const travelersValidation = validateNumTravelers(numTravelers);
    if (!travelersValidation.isValid) {
      toast({
        title: "Error",
        description: travelersValidation.errors[0],
        variant: "destructive",
      });
      return;
    }

    if (!selectedAccommodation) {
      toast({
        title: "Error",
        description: "Por favor selecciona un hospedaje",
        variant: "destructive",
      });
      return;
    }

    addToCart({
      destinationId: destinationId!,
      destination: destination!,
      startDate,
      endDate,
      numTravelers,
      accommodation: selectedAccommodationData!,
      transport: selectedTransportData || null,
      activities: selectedActivitiesData || [],
      totalPrice,
    });

    toast({
      title: "¡Agregado al carrito!",
      description: "Tu paquete ha sido agregado al carrito",
    });

    navigate("/cart");
  };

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
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Personaliza tu Paquete
              </h1>
              <p className="text-xl text-muted-foreground">
                {destination?.name} - {destination?.city}, {destination?.country}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Dates and Travelers */}
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Fechas y Viajeros</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label>Fecha de Inicio</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? (
                              format(startDate, "PPP", { locale: es })
                            ) : (
                              <span>Selecciona fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={setStartDate}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>Fecha de Fin</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? (
                              format(endDate, "PPP", { locale: es })
                            ) : (
                              <span>Selecciona fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={setEndDate}
                            disabled={(date) =>
                              !startDate || date <= startDate || date < new Date()
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Número de Viajeros</Label>
                    <Input
                      type="number"
                      min="1"
                      value={numTravelers}
                      onChange={(e) => setNumTravelers(parseInt(e.target.value) || 1)}
                      className="max-w-32"
                    />
                  </div>
                  {numNights > 0 && (
                    <p className="text-sm text-muted-foreground mt-4">
                      Duración: {numNights} noche{numNights !== 1 ? "s" : ""}
                    </p>
                  )}
                </Card>

                {/* Accommodation */}
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-6">Hospedaje</h2>
                  {accommodations && accommodations.length > 0 ? (
                    <RadioGroup
                      value={selectedAccommodation || ""}
                      onValueChange={setSelectedAccommodation}
                    >
                      <div className="space-y-4">
                        {accommodations.map((acc) => (
                          <div
                            key={acc.id}
                            className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <RadioGroupItem value={acc.id} id={acc.id} className="mt-1" />
                            <label
                              htmlFor={acc.id}
                              className="flex-1 cursor-pointer space-y-1"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="font-semibold">{acc.name}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {acc.type} • {acc.capacity} personas
                                  </p>
                                  {acc.description && (
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {acc.description}
                                    </p>
                                  )}
                                </div>
                                <div className="text-right">
                                  <p className="font-bold">
                                    {formatPrice(acc.price_per_night)}/noche
                                  </p>
                                  {numNights > 0 && (
                                    <p className="text-sm text-muted-foreground">
                                      Total:{" "}
                                      {formatPrice(
                                        acc.price_per_night * numNights * numTravelers
                                      )}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  ) : (
                    <p className="text-muted-foreground">
                      No hay opciones de hospedaje disponibles
                    </p>
                  )}
                </Card>

                {/* Transport */}
                {transports && transports.length > 0 && (
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Transporte</h2>
                    <RadioGroup
                      value={selectedTransport || ""}
                      onValueChange={setSelectedTransport}
                    >
                      <div className="space-y-4">
                        {transports.map((transport) => (
                          <div
                            key={transport.id}
                            className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                          >
                            <RadioGroupItem
                              value={transport.id}
                              id={transport.id}
                              className="mt-1"
                            />
                            <label
                              htmlFor={transport.id}
                              className="flex-1 cursor-pointer space-y-1"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="font-semibold">{transport.name}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {transport.type}
                                  </p>
                                  {transport.description && (
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {transport.description}
                                    </p>
                                  )}
                                </div>
                                <div className="text-right">
                                  <p className="font-bold">
                                    {formatPrice(transport.price)} por persona
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    Total: {formatPrice(transport.price * numTravelers)}
                                  </p>
                                </div>
                              </div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </Card>
                )}

                {/* Activities */}
                {activities && activities.length > 0 && (
                  <Card className="p-6">
                    <h2 className="text-2xl font-bold mb-6">Actividades</h2>
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <div
                          key={activity.id}
                          className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <Checkbox
                            id={activity.id}
                            checked={selectedActivities.includes(activity.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedActivities([...selectedActivities, activity.id]);
                              } else {
                                setSelectedActivities(
                                  selectedActivities.filter((id) => id !== activity.id)
                                );
                              }
                            }}
                            className="mt-1"
                          />
                          <label
                            htmlFor={activity.id}
                            className="flex-1 cursor-pointer space-y-1"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold">{activity.name}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {activity.type}
                                  {activity.duration_hours &&
                                    ` • ${activity.duration_hours} horas`}
                                </p>
                                {activity.description && (
                                  <p className="text-sm text-muted-foreground mt-1">
                                    {activity.description}
                                  </p>
                                )}
                              </div>
                              <div className="text-right">
                                <p className="font-bold">
                                  {formatPrice(activity.price)} por persona
                                </p>
                              </div>
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
              </div>

              {/* Summary Sidebar */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-24">
                  <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                  <div className="space-y-4">
                    {selectedAccommodationData && (
                      <div>
                        <p className="text-sm text-muted-foreground">Hospedaje</p>
                        <p className="font-semibold">{selectedAccommodationData.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(accommodationPrice)}
                        </p>
                      </div>
                    )}
                    {selectedTransportData && (
                      <div>
                        <p className="text-sm text-muted-foreground">Transporte</p>
                        <p className="font-semibold">{selectedTransportData.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(transportPrice)}
                        </p>
                      </div>
                    )}
                    {selectedActivitiesData && selectedActivitiesData.length > 0 && (
                      <div>
                        <p className="text-sm text-muted-foreground">Actividades</p>
                        {selectedActivitiesData.map((act) => (
                          <p key={act.id} className="text-sm">
                            {act.name}
                          </p>
                        ))}
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(activitiesPrice)}
                        </p>
                      </div>
                    )}
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">Total</span>
                        <span className="text-2xl font-bold text-primary">
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                    </div>
                    <Button
                      className="w-full bg-gradient-hero hover:opacity-90 mt-6"
                      size="lg"
                      onClick={handleAddToCart}
                    >
                      Agregar al Carrito
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        defaultTab="login"
        onSuccess={() => {
          // El usuario ya está autenticado, puede continuar
        }}
      />
    </div>
  );
};

export default CustomizePackage;

