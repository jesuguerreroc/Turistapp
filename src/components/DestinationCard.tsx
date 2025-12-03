import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface DestinationCardProps {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  price: number;
  description: string;
}

export const DestinationCard = ({
  id,
  name,
  location,
  image,
  rating,
  price,
  description,
}: DestinationCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card className="overflow-hidden border-border bg-card hover:shadow-hover transition-all duration-300">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {rating > 0 && (
            <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {name}
            </h3>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground mb-3">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{location}</span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center justify-between">
            {price > 0 ? (
              <div>
                <span className="text-2xl font-bold text-primary">
                  ${price}
                </span>
                <span className="text-sm text-muted-foreground"> / persona</span>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                Precio personalizable
              </div>
            )}
            <Link to={`/destinations/${id}`}>
              <Button className="bg-gradient-hero hover:opacity-90 transition-opacity">
                Ver Detalles
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
