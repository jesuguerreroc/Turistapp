import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Star } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const ReviewsManagement = () => {
  const { data: reviews, isLoading } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select(
          `
          *,
          profiles(full_name, email),
          destinations(name, city, country)
        `
        )
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return <div className="text-center py-12">Cargando reseñas...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">Gestión de Reseñas</h1>
        <p className="text-muted-foreground">
          Ver y administrar las reseñas de los usuarios
        </p>
      </div>

      <Card className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuario</TableHead>
              <TableHead>Destino</TableHead>
              <TableHead>Calificación</TableHead>
              <TableHead>Comentario</TableHead>
              <TableHead>Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reviews?.map((review: any) => (
              <TableRow key={review.id}>
                <TableCell className="font-medium">
                  {review.profiles?.full_name || "Usuario"}
                </TableCell>
                <TableCell>
                  {review.destinations?.name || "-"}
                </TableCell>
                <TableCell>
                  <StarRating
                    rating={review.rating}
                    size="sm"
                    readonly={true}
                    showNumber={true}
                  />
                </TableCell>
                <TableCell className="max-w-md">
                  {review.comment || "-"}
                </TableCell>
                <TableCell>
                  {format(new Date(review.created_at), "PPP", { locale: es })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default ReviewsManagement;
