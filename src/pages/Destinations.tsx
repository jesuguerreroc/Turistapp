import { Navbar } from "@/components/Navbar";
import { DestinationCard } from "@/components/DestinationCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data: destinations, isLoading } = useQuery({
    queryKey: ["destinations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("is_active", true)
        .order("is_featured", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const { data: reviews } = useQuery({
    queryKey: ["reviews-for-destinations"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("destination_id, rating");

      if (error) throw error;
      return data;
    },
  });

  // Get unique countries for filter
  const countries = useMemo(() => {
    if (!destinations) return [];
    const uniqueCountries = Array.from(
      new Set(destinations.map((d) => d.country))
    ).sort();
    return uniqueCountries;
  }, [destinations]);

  // Calculate average rating for each destination
  const destinationsWithRatings = useMemo(() => {
    return (
      destinations?.map((dest) => {
        const destReviews =
          reviews?.filter((r) => r.destination_id === dest.id) || [];
        const avgRating =
          destReviews.length > 0
            ? destReviews.reduce((sum, r) => sum + r.rating, 0) /
              destReviews.length
            : 0;

        return {
          ...dest,
          rating: avgRating,
          location: `${dest.city}, ${dest.country}`,
          image: dest.image_url || "/placeholder.svg",
          price: 0, // Will be calculated from packages
        };
      }) || []
    );
  }, [destinations, reviews]);

  // Apply filters
  const filteredDestinations = useMemo(() => {
    let filtered = destinationsWithRatings.filter(
      (dest) =>
        dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dest.city.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Filter by country
    if (selectedCountry !== "all") {
      filtered = filtered.filter((dest) => dest.country === selectedCountry);
    }

    // Filter by minimum rating
    filtered = filtered.filter((dest) => dest.rating >= minRating);

    // Sort
    switch (sortBy) {
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "country":
        filtered.sort((a, b) => a.country.localeCompare(b.country));
        break;
      case "featured":
      default:
        filtered.sort((a, b) => {
          if (a.is_featured && !b.is_featured) return -1;
          if (!a.is_featured && b.is_featured) return 1;
          return (
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
          );
        });
        break;
    }

    return filtered;
  }, [
    destinationsWithRatings,
    searchTerm,
    selectedCountry,
    minRating,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCountry("all");
    setMinRating(0);
    setSortBy("featured");
  };

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedCountry !== "all" ||
    minRating > 0 ||
    sortBy !== "featured";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explora Nuestros Destinos
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Encuentra el lugar perfecto para tu próxima aventura
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Buscar destinos por nombre o ubicación..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="lg" className="gap-2">
                    <SlidersHorizontal className="h-5 w-5" />
                    Filtros
                    {hasActiveFilters && (
                      <span className="ml-1 bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                        !
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[400px] sm:w-[540px]">
                  <SheetHeader>
                    <SheetTitle>Filtros de Búsqueda</SheetTitle>
                    <SheetDescription>
                      Refina tu búsqueda para encontrar el destino perfecto
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <div className="space-y-2">
                      <Label>Ordenar por</Label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="featured">Destacados</SelectItem>
                          <SelectItem value="rating">Mejor Calificación</SelectItem>
                          <SelectItem value="name">Nombre (A-Z)</SelectItem>
                          <SelectItem value="country">País (A-Z)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>País</Label>
                      <Select
                        value={selectedCountry}
                        onValueChange={setSelectedCountry}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Todos los países" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Todos los países</SelectItem>
                          {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Calificación mínima: {minRating.toFixed(1)}</Label>
                      <Slider
                        value={[minRating]}
                        onValueChange={(value) => setMinRating(value[0])}
                        max={5}
                        min={0}
                        step={0.5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>0</span>
                        <span>5</span>
                      </div>
                    </div>
                    {hasActiveFilters && (
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        className="w-full gap-2"
                      >
                        <X className="h-4 w-4" />
                        Limpiar Filtros
                      </Button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            {/* Active filters display */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2">
                {searchTerm && (
                  <Badge variant="secondary" className="gap-2">
                    Búsqueda: {searchTerm}
                    <button
                      onClick={() => setSearchTerm("")}
                      className="hover:bg-muted rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {selectedCountry !== "all" && (
                  <Badge variant="secondary" className="gap-2">
                    País: {selectedCountry}
                    <button
                      onClick={() => setSelectedCountry("all")}
                      className="hover:bg-muted rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {minRating > 0 && (
                  <Badge variant="secondary" className="gap-2">
                    Calificación: {minRating}+
                    <button
                      onClick={() => setMinRating(0)}
                      className="hover:bg-muted rounded-full p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </motion.div>

          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Cargando destinos...</p>
            </div>
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-muted-foreground">
                  {filteredDestinations.length} destino{filteredDestinations.length !== 1 ? 's' : ''} encontrado{filteredDestinations.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Destinations Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((destination, index) => (
                  <motion.div
                    key={destination.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <DestinationCard
                      id={destination.id}
                      name={destination.name}
                      location={destination.location}
                      image={destination.image}
                      rating={destination.rating}
                      price={destination.price}
                      description={destination.description}
                    />
                  </motion.div>
                ))}
              </div>

              {filteredDestinations.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <p className="text-xl text-muted-foreground">
                    No se encontraron destinos con esa búsqueda
                  </p>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
