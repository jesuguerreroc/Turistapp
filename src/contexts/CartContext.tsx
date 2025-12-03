import { createContext, useContext, useState, ReactNode } from "react";
import type { Database } from "@/integrations/supabase/types";

type Destination = Database["public"]["Tables"]["destinations"]["Row"];
type Accommodation = Database["public"]["Tables"]["accommodations"]["Row"];
type Transport = Database["public"]["Tables"]["transports"]["Row"];
type Activity = Database["public"]["Tables"]["activities"]["Row"];

export interface CartItem {
  destinationId: string;
  destination: Destination;
  startDate: Date;
  endDate: Date;
  numTravelers: number;
  accommodation: Accommodation;
  transport: Transport | null;
  activities: Activity[];
  totalPrice: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems((prev) => [...prev, item]);
  };

  const removeFromCart = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}



