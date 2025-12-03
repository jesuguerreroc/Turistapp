import { useParams, Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Star, Calendar, Users, ArrowLeft } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { formatPrice } from "@/lib/supabase-helpers";
import { AuthModal } from "@/components/AuthModal";
import { useState } from "react";

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const { data: destination, isLoading } = useQuery({
    queryKey: ["destination", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("id", id)
        .eq("is_active", true)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: accommodations } = useQuery({
    queryKey: ["accommodations", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("accommodations")
        .select("*")
        .eq("destination_id", id)
        .eq("is_available", true);

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: activities } = useQuery({
    queryKey: ["activities", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("activities")
        .select("*")
        .eq("destination_id", id)
        .eq("is_available", true);

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const { data: reviews } = useQuery({
    queryKey: ["reviews", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*, profiles(full_name)")
        .eq("destination_id", id)
        .order("created_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="container mx-auto">
            <div className="animate-pulse space-y-4">
              <div className="h-64 bg-muted rounded-lg"></div>
              <div className="h-8 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-12 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Destino no encontrado</h1>
            <Link to="/destinations">
              <Button>Volver a Destinos</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const averageRating =
    reviews && reviews.length > 0
      ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
      : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <Link to="/destinations">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver a Destinos
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Hero Image */}
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src={destination.image_url || "/placeholder.svg"}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  {destination.name}
                </h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-5 w-5" />
                    <span className="text-lg">
                      {destination.city}, {destination.country}
                    </span>
                  </div>
                  {averageRating > 0 && (
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg">{averageRating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Acerca de este destino</h2>
              <p className="text-muted-foreground leading-relaxed">
                {destination.description}
              </p>
            </Card>

            {/* Accommodations Preview */}
            {accommodations && accommodations.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Opciones de Hospedaje</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {accommodations.slice(0, 2).map((acc) => (
                    <div key={acc.id} className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">{acc.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {acc.type} • {acc.capacity} personas
                      </p>
                      <p className="text-lg font-bold text-primary">
                        {formatPrice(acc.price_per_night)}/noche
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Activities Preview */}
            {activities && activities.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Actividades Disponibles</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activities.slice(0, 3).map((activity) => (
                    <div key={activity.id} className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">{activity.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {activity.type}
                      </p>
                      <p className="text-lg font-bold text-primary">
                        {formatPrice(activity.price)}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Reviews */}
            {reviews && reviews.length > 0 && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Comentarios</h2>
                <div className="space-y-4">
                  {reviews.map((review: any) => (
                    <div key={review.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center gap-2 mb-2">
                        <StarRating
                          rating={review.rating}
                          size="sm"
                          readonly={true}
                        />
                        <span className="font-semibold">
                          {review.profiles?.full_name || "Usuario"}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-muted-foreground">{review.comment}</p>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* CTA */}
            <div className="flex justify-center">
              {user ? (
                <Link to={`/customize-package/${destination.id}`}>
                  <Button size="lg" className="bg-gradient-hero hover:opacity-90">
                    Personalizar Paquete
                  </Button>
                </Link>
              ) : (
                <Button
                  size="lg"
                  className="bg-gradient-hero hover:opacity-90"
                  onClick={() => setAuthModalOpen(true)}
                >
                  Inicia Sesión para Reservar
                </Button>
              )}
            </div>

            {/* Auth Modal */}
            <AuthModal
              open={authModalOpen}
              onOpenChange={setAuthModalOpen}
              defaultTab="login"
              onSuccess={() => {
                if (destination?.id) {
                  navigate(`/customize-package/${destination.id}`);
                }
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;

