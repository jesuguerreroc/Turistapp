import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, MapPin, Package, Building2, ShoppingBag, Star, Hotel, Car, Activity, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import UsersManagement from "./UsersManagement";
import DestinationsManagement from "./DestinationsManagement";
import PackagesManagement from "./PackagesManagement";
import ProvidersManagement from "./ProvidersManagement";
import AccommodationsManagement from "./AccommodationsManagement";
import TransportsManagement from "./TransportsManagement";
import ActivitiesManagement from "./ActivitiesManagement";
import BookingsManagement from "./BookingsManagement";
import ReviewsManagement from "./ReviewsManagement";

const Dashboard = () => {
  const location = useLocation();

  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [users, destinations, packages, providers, bookings, reviews] =
        await Promise.all([
          supabase.from("profiles").select("id", { count: "exact", head: true }),
          supabase
            .from("destinations")
            .select("id", { count: "exact", head: true }),
          supabase.from("packages").select("id", { count: "exact", head: true }),
          supabase.from("providers").select("id", { count: "exact", head: true }),
          supabase.from("bookings").select("id", { count: "exact", head: true }),
          supabase.from("reviews").select("id", { count: "exact", head: true }),
        ]);

      return {
        users: users.count || 0,
        destinations: destinations.count || 0,
        packages: packages.count || 0,
        providers: providers.count || 0,
        bookings: bookings.count || 0,
        reviews: reviews.count || 0,
      };
    },
  });

  const menuItems = [
    { path: "/admin", label: "Dashboard", icon: null },
    { path: "/admin/users", label: "Usuarios", icon: Users },
    { path: "/admin/destinations", label: "Destinos", icon: MapPin },
    { path: "/admin/packages", label: "Paquetes", icon: Package },
    { path: "/admin/providers", label: "Proveedores", icon: Building2 },
    { path: "/admin/accommodations", label: "Hospedajes", icon: Hotel },
    { path: "/admin/transports", label: "Transportes", icon: Car },
    { path: "/admin/activities", label: "Actividades", icon: Activity },
    { path: "/admin/bookings", label: "Reservas", icon: Calendar },
    { path: "/admin/reviews", label: "Reseñas", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-4 sticky top-24">
                <h2 className="text-xl font-bold mb-4">Panel Administrativo</h2>
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link key={item.path} to={item.path}>
                        <Button
                          variant={isActive ? "default" : "ghost"}
                          className="w-full justify-start gap-2"
                        >
                          {Icon && <Icon className="h-4 w-4" />}
                          {item.label}
                        </Button>
                      </Link>
                    );
                  })}
                </nav>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Routes>
                <Route
                  path="/"
                  element={
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div>
                        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
                        <p className="text-muted-foreground">
                          Resumen general de TuristApp
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Users className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.users || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Usuarios</h3>
                          <p className="text-sm text-muted-foreground">
                            Total registrados
                          </p>
                        </Card>

                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <MapPin className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.destinations || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Destinos</h3>
                          <p className="text-sm text-muted-foreground">
                            Destinos activos
                          </p>
                        </Card>

                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Package className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.packages || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Paquetes</h3>
                          <p className="text-sm text-muted-foreground">
                            Paquetes disponibles
                          </p>
                        </Card>

                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Building2 className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.providers || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Proveedores</h3>
                          <p className="text-sm text-muted-foreground">
                            Proveedores activos
                          </p>
                        </Card>

                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <ShoppingBag className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.bookings || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Reservas</h3>
                          <p className="text-sm text-muted-foreground">
                            Total de reservas
                          </p>
                        </Card>

                        <Card className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <Star className="h-8 w-8 text-primary" />
                            <span className="text-3xl font-bold">
                              {stats?.reviews || 0}
                            </span>
                          </div>
                          <h3 className="font-semibold">Reseñas</h3>
                          <p className="text-sm text-muted-foreground">
                            Comentarios recibidos
                          </p>
                        </Card>
                      </div>
                    </motion.div>
                  }
                />
                <Route path="/users" element={<UsersManagement />} />
                <Route path="/destinations" element={<DestinationsManagement />} />
                <Route path="/packages" element={<PackagesManagement />} />
                <Route path="/providers" element={<ProvidersManagement />} />
                <Route path="/accommodations" element={<AccommodationsManagement />} />
                <Route path="/transports" element={<TransportsManagement />} />
                <Route path="/activities" element={<ActivitiesManagement />} />
                <Route path="/bookings" element={<BookingsManagement />} />
                <Route path="/reviews" element={<ReviewsManagement />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

