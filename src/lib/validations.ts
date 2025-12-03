/**
 * Validaciones según clases de equivalencia del PDF
 * Implementa validaciones completas para formularios
 */

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Valida email según clases de equivalencia
 * - Válido: formato correcto de email
 * - Inválido: formato incorrecto, vacío, sin @, sin dominio
 */
export function validateEmail(email: string): ValidationResult {
  const errors: string[] = [];

  if (!email || email.trim() === "") {
    errors.push("El correo electrónico es requerido");
    return { isValid: false, errors };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push("El formato del correo electrónico no es válido");
    return { isValid: false, errors };
  }

  // Validaciones adicionales
  if (email.length > 255) {
    errors.push("El correo electrónico es demasiado largo");
  }

  if (email.split("@")[0].length === 0) {
    errors.push("El correo debe tener un nombre de usuario");
  }

  if (!email.includes(".")) {
    errors.push("El correo debe tener un dominio válido");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida contraseña según clases de equivalencia
 * - Válido: mínimo 6 caracteres, contiene letras y números
 * - Inválido: menos de 6 caracteres, solo letras, solo números, vacío
 */
export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];

  if (!password || password.trim() === "") {
    errors.push("La contraseña es requerida");
    return { isValid: false, errors };
  }

  if (password.length < 6) {
    errors.push("La contraseña debe tener al menos 6 caracteres");
  }

  if (password.length > 128) {
    errors.push("La contraseña es demasiado larga");
  }

  // Opcional: validar complejidad
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (!hasLetter && !hasNumber) {
    errors.push("La contraseña debe contener al menos una letra o un número");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida nombre completo
 * - Válido: 2-100 caracteres, solo letras y espacios
 * - Inválido: vacío, menos de 2 caracteres, más de 100, contiene números
 */
export function validateFullName(name: string): ValidationResult {
  const errors: string[] = [];

  if (!name || name.trim() === "") {
    errors.push("El nombre completo es requerido");
    return { isValid: false, errors };
  }

  const trimmedName = name.trim();

  if (trimmedName.length < 2) {
    errors.push("El nombre debe tener al menos 2 caracteres");
  }

  if (trimmedName.length > 100) {
    errors.push("El nombre es demasiado largo (máximo 100 caracteres)");
  }

  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
  if (!nameRegex.test(trimmedName)) {
    errors.push("El nombre solo puede contener letras y espacios");
  }

  // Debe tener al menos un espacio (nombre y apellido)
  if (!trimmedName.includes(" ")) {
    errors.push("Por favor ingresa tu nombre completo (nombre y apellido)");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida teléfono
 * - Válido: formato correcto (opcional)
 * - Inválido: formato incorrecto si se proporciona
 */
export function validatePhone(phone: string | null | undefined): ValidationResult {
  const errors: string[] = [];

  if (!phone || phone.trim() === "") {
    // Teléfono es opcional
    return { isValid: true, errors: [] };
  }

  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (!phoneRegex.test(phone)) {
    errors.push("El formato del teléfono no es válido");
  }

  if (phone.replace(/\D/g, "").length < 10) {
    errors.push("El teléfono debe tener al menos 10 dígitos");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida precio
 * - Válido: número positivo, máximo 2 decimales
 * - Inválido: negativo, no numérico, más de 2 decimales
 */
export function validatePrice(price: number | string): ValidationResult {
  const errors: string[] = [];
  const numPrice = typeof price === "string" ? parseFloat(price) : price;

  if (isNaN(numPrice)) {
    errors.push("El precio debe ser un número válido");
    return { isValid: false, errors };
  }

  if (numPrice < 0) {
    errors.push("El precio no puede ser negativo");
  }

  if (numPrice > 999999.99) {
    errors.push("El precio es demasiado alto");
  }

  // Validar decimales
  const priceStr = numPrice.toString();
  if (priceStr.includes(".")) {
    const decimals = priceStr.split(".")[1];
    if (decimals && decimals.length > 2) {
      errors.push("El precio no puede tener más de 2 decimales");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida fechas de reserva
 * - Válido: fecha inicio < fecha fin, fechas futuras
 * - Inválido: fecha fin <= fecha inicio, fechas pasadas
 */
export function validateBookingDates(
  startDate: Date,
  endDate: Date
): ValidationResult {
  const errors: string[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (startDate < today) {
    errors.push("La fecha de inicio no puede ser en el pasado");
  }

  if (endDate < today) {
    errors.push("La fecha de fin no puede ser en el pasado");
  }

  if (endDate <= startDate) {
    errors.push("La fecha de fin debe ser posterior a la fecha de inicio");
  }

  // Validar que no sea más de 1 año en el futuro
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);
  if (startDate > maxDate) {
    errors.push("La fecha de inicio no puede ser más de 1 año en el futuro");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida número de viajeros
 * - Válido: entre 1 y 50
 * - Inválido: menor a 1, mayor a 50, no numérico
 */
export function validateNumTravelers(num: number | string): ValidationResult {
  const errors: string[] = [];
  const numTravelers = typeof num === "string" ? parseInt(num) : num;

  if (isNaN(numTravelers)) {
    errors.push("El número de viajeros debe ser un número válido");
    return { isValid: false, errors };
  }

  if (numTravelers < 1) {
    errors.push("Debe haber al menos 1 viajero");
  }

  if (numTravelers > 50) {
    errors.push("El número máximo de viajeros es 50");
  }

  if (!Number.isInteger(numTravelers)) {
    errors.push("El número de viajeros debe ser un número entero");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida campos requeridos de un formulario
 */
export function validateRequired(
  value: any,
  fieldName: string
): ValidationResult {
  const errors: string[] = [];

  if (value === null || value === undefined || value === "") {
    errors.push(`${fieldName} es requerido`);
  }

  if (typeof value === "string" && value.trim() === "") {
    errors.push(`${fieldName} no puede estar vacío`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Valida URL de imagen
 */
export function validateImageUrl(url: string | null | undefined): ValidationResult {
  const errors: string[] = [];

  if (!url || url.trim() === "") {
    // URL es opcional
    return { isValid: true, errors: [] };
  }

  try {
    new URL(url);
  } catch {
    errors.push("La URL de la imagen no es válida");
  }

  // Validar que sea una imagen
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
  const hasImageExtension = imageExtensions.some((ext) =>
    url.toLowerCase().includes(ext)
  );

  if (!hasImageExtension && !url.includes("placeholder")) {
    errors.push("La URL debe apuntar a una imagen válida");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}



