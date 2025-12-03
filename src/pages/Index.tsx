import { Navbar } from "@/components/Navbar";
import { DestinationCard } from "@/components/DestinationCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Map, Shield, Clock, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-beach.jpg";

const features = [
  {
    icon: Search,
    title: "Explora Destinos",
    description: "Descubre lugares increíbles alrededor del mundo",
  },
  {
    icon: Map,
    title: "Personaliza tu Viaje",
    description: "Crea paquetes a tu medida con hospedaje y actividades",
  },
  {
    icon: Shield,
    title: "Reserva Segura",
    description: "Pago seguro y confirmación instantánea",
  },
  {
    icon: Clock,
    title: "Soporte 24/7",
    description: "Estamos aquí para ayudarte en todo momento",
  },
];

const Index = () => {
  // Obtener los 3 destinos más visitados basados en reservas
  const { data: mostVisitedDestinations, isLoading: isLoadingDestinations } = useQuery({
    queryKey: ["most-visited-destinations"],
    queryFn: async () => {
      // Contar reservas por destino
      const { data: bookings, error: bookingsError } = await supabase
        .from("bookings")
        .select("destination_id")
        .eq("status", "confirmada");

      if (bookingsError) throw bookingsError;

      // Contar ocurrencias por destino
      const destinationCounts = bookings?.reduce((acc: any, booking: any) => {
        acc[booking.destination_id] = (acc[booking.destination_id] || 0) + 1;
        return acc;
      }, {});

      // Ordenar por cantidad de reservas y tomar top 3
      const topDestinations = Object.entries(destinationCounts || {})
        .sort(([, a]: any, [, b]: any) => b - a)
        .slice(0, 3)
        .map(([id]) => id);

      if (topDestinations.length === 0) {
        // Si no hay reservas, mostrar destinos destacados
        const { data: featured, error } = await supabase
          .from("destinations")
          .select("*")
          .eq("is_featured", true)
          .eq("is_active", true)
          .limit(3)
          .order("created_at", { ascending: false });

        if (error) throw error;
        return featured || [];
      }

      // Obtener información de los destinos más visitados
      const { data: destinations, error } = await supabase
        .from("destinations")
        .select("*")
        .in("id", topDestinations)
        .eq("is_active", true);

      if (error) throw error;

      // Ordenar según el orden de topDestinations
      return topDestinations
        .map((id) => destinations?.find((d) => d.id === id))
        .filter(Boolean);
    },
  });

  // Obtener ratings promedio para los destinos
  const { data: reviews } = useQuery({
    queryKey: ["reviews-for-most-visited"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("destination_id, rating");

      if (error) throw error;
      return data;
    },
  });

  // Calcular ratings promedio y preparar datos para mostrar
  const featuredDestinations = mostVisitedDestinations?.map((dest: any) => {
    const destReviews = reviews?.filter((r) => r.destination_id === dest.id) || [];
    const avgRating =
      destReviews.length > 0
        ? destReviews.reduce((sum, r) => sum + r.rating, 0) / destReviews.length
        : 0;

    return {
      id: dest.id,
      name: dest.name,
      location: `${dest.city}, ${dest.country}`,
      image: dest.image_url || heroImage,
      rating: avgRating,
      price: 0, // Se calculará desde paquetes si es necesario
      description: dest.description || "",
    };
  }) || [];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Tu Próxima Aventura
            <span className="block bg-gradient-hero bg-clip-text text-transparent mt-2">
              Comienza Aquí
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Descubre destinos increíbles, personaliza tu viaje perfecto y crea recuerdos inolvidables
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/destinations">
              <Button size="lg" className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg px-8 py-6">
                Explorar Destinos
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg px-8 py-6">
                Comenzar Gratis
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              ¿Por qué elegir TuristApp?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              La forma más fácil y segura de planificar tu próximo viaje
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-hover transition-all duration-300"
              >
                <div className="bg-gradient-hero p-3 rounded-lg w-fit mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="h-8 w-8 text-primary" />
              <h2 className="text-4xl md:text-5xl font-bold">
                Destinos Más Visitados
              </h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Los destinos favoritos de nuestros viajeros
            </p>
          </motion.div>

          {isLoadingDestinations ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Cargando destinos populares...</p>
            </div>
          ) : featuredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredDestinations.map((destination, index) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <DestinationCard {...destination} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                Aún no hay destinos visitados. ¡Sé el primero en reservar!
              </p>
            </div>
          )}

          <div className="text-center">
            <Link to="/destinations">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Ver Todos los Destinos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para tu próxima aventura?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Únete a miles de viajeros que ya han descubierto sus destinos soñados
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6">
                Comenzar Ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="bg-gradient-hero p-2 rounded-lg">
              <Search className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-hero bg-clip-text text-transparent">
              TuristApp
            </span>
          </div>
          <p>© 2024 TuristApp. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
