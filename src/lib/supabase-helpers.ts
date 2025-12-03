import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type AppRole = Database["public"]["Enums"]["app_role"];

/**
 * Verifica si el usuario actual tiene un rol específico
 */
export async function checkUserRole(role: AppRole): Promise<boolean> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return false;

  const { data, error } = await supabase.rpc("has_role", {
    _user_id: user.id,
    _role: role,
  });

  if (error) {
    console.error("Error checking user role:", error);
    return false;
  }

  return data ?? false;
}

/**
 * Obtiene el perfil del usuario actual
 */
export async function getCurrentUserProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching user profile:", error);
    return null;
  }

  return data;
}

/**
 * Obtiene los roles del usuario actual
 */
export async function getUserRoles(): Promise<AppRole[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  if (error) {
    console.error("Error fetching user roles:", error);
    return [];
  }

  return (data?.map((r) => r.role) ?? []) as AppRole[];
}

/**
 * Verifica si el usuario actual es administrador
 */
export async function isAdmin(): Promise<boolean> {
  return checkUserRole("admin");
}

/**
 * Verifica si el usuario actual es viajero
 */
export async function isTraveler(): Promise<boolean> {
  return checkUserRole("viajero");
}

/**
 * Obtiene el usuario autenticado actual
 */
export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error("Error getting current user:", error);
    return null;
  }

  return user;
}

/**
 * Calcula el precio total de un paquete personalizado
 */
export function calculatePackagePrice(
  basePrice: number,
  accommodationPricePerNight: number | null,
  transportPrice: number | null,
  activitiesPrice: number,
  numNights: number,
  numTravelers: number
): number {
  let total = basePrice;

  if (accommodationPricePerNight) {
    total += accommodationPricePerNight * numNights * numTravelers;
  }

  if (transportPrice) {
    total += transportPrice * numTravelers;
  }

  total += activitiesPrice * numTravelers;

  return Math.round(total * 100) / 100; // Redondear a 2 decimales
}

/**
 * Formatea un precio como moneda
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(price);
}

/**
 * Calcula el número de noches entre dos fechas
 */
export function calculateNights(startDate: Date, endDate: Date): number {
  const diffTime = endDate.getTime() - startDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}



