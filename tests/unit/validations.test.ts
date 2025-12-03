import { describe, it, expect } from 'vitest';
import {
	validateEmail,
	validatePassword,
	validateFullName,
	validatePhone,
	validatePrice,
	validateBookingDates,
	validateNumTravelers,
	validateRequired,
	validateImageUrl,
} from '@/lib/validations';

describe('Validaciones de Email', () => {
	it('debe validar un email correcto', () => {
		const result = validateEmail('usuario@ejemplo.com');
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe rechazar un email vacío', () => {
		const result = validateEmail('');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El correo electrónico es requerido');
	});

	it('debe rechazar un email sin @', () => {
		const result = validateEmail('usuarioejemplo.com');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El formato del correo electrónico no es válido');
	});

	it('debe rechazar un email sin dominio', () => {
		const result = validateEmail('usuario@');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El formato del correo electrónico no es válido');
	});

	it('debe rechazar un email sin extensión', () => {
		const result = validateEmail('usuario@ejemplo');
		expect(result.isValid).toBe(false);
	});

	it('debe rechazar un email demasiado largo', () => {
		const longEmail = 'a'.repeat(250) + '@ejemplo.com';
		const result = validateEmail(longEmail);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El correo electrónico es demasiado largo');
	});
});

describe('Validaciones de Contraseña', () => {
	it('debe validar una contraseña válida', () => {
		const result = validatePassword('pass123');
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe rechazar una contraseña vacía', () => {
		const result = validatePassword('');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La contraseña es requerida');
	});

	it('debe rechazar una contraseña menor a 6 caracteres', () => {
		const result = validatePassword('abc12');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La contraseña debe tener al menos 6 caracteres');
	});

	it('debe validar una contraseña de exactamente 6 caracteres', () => {
		const result = validatePassword('abc123');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar una contraseña demasiado larga', () => {
		const result = validatePassword('a'.repeat(130));
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La contraseña es demasiado larga');
	});
});

describe('Validaciones de Nombre Completo', () => {
	it('debe validar un nombre completo válido', () => {
		const result = validateFullName('Juan Pérez');
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe rechazar un nombre vacío', () => {
		const result = validateFullName('');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El nombre completo es requerido');
	});

	it('debe rechazar un nombre demasiado corto', () => {
		const result = validateFullName('A');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El nombre debe tener al menos 2 caracteres');
	});

	it('debe rechazar un nombre sin apellido', () => {
		const result = validateFullName('Juan');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('Por favor ingresa tu nombre completo (nombre y apellido)');
	});

	it('debe rechazar un nombre con números', () => {
		const result = validateFullName('Juan Pérez123');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El nombre solo puede contener letras y espacios');
	});

	it('debe validar nombres con tildes', () => {
		const result = validateFullName('José María García');
		expect(result.isValid).toBe(true);
	});

	it('debe validar nombres con ñ', () => {
		const result = validateFullName('Iñaki Núñez');
		expect(result.isValid).toBe(true);
	});
});

describe('Validaciones de Teléfono', () => {
	it('debe validar un teléfono válido', () => {
		const result = validatePhone('+34 123 456 789');
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe permitir teléfono vacío (opcional)', () => {
		const result = validatePhone('');
		expect(result.isValid).toBe(true);
	});

	it('debe validar formato con paréntesis', () => {
		const result = validatePhone('(123) 456-7890');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar teléfono con menos de 10 dígitos', () => {
		const result = validatePhone('123456789');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El teléfono debe tener al menos 10 dígitos');
	});

	it('debe rechazar teléfono con caracteres inválidos', () => {
		const result = validatePhone('123-456-789a');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El formato del teléfono no es válido');
	});
});

describe('Validaciones de Precio', () => {
	it('debe validar un precio válido', () => {
		const result = validatePrice(99.99);
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe validar precio como string', () => {
		const result = validatePrice('49.95');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar precio negativo', () => {
		const result = validatePrice(-10);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El precio no puede ser negativo');
	});

	it('debe rechazar precio no numérico', () => {
		const result = validatePrice('abc');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El precio debe ser un número válido');
	});

	it('debe rechazar precio con más de 2 decimales', () => {
		const result = validatePrice(99.999);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El precio no puede tener más de 2 decimales');
	});

	it('debe rechazar precio demasiado alto', () => {
		const result = validatePrice(9999999);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El precio es demasiado alto');
	});

	it('debe validar precio con 2 decimales exactos', () => {
		const result = validatePrice(99.99);
		expect(result.isValid).toBe(true);
	});
});

describe('Validaciones de Fechas de Reserva', () => {
	it('debe validar fechas futuras válidas', () => {
		const startDate = new Date();
		startDate.setDate(startDate.getDate() + 5);
		const endDate = new Date();
		endDate.setDate(endDate.getDate() + 10);

		const result = validateBookingDates(startDate, endDate);
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe rechazar fecha de inicio en el pasado', () => {
		const startDate = new Date();
		startDate.setDate(startDate.getDate() - 5);
		const endDate = new Date();
		endDate.setDate(endDate.getDate() + 5);

		const result = validateBookingDates(startDate, endDate);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La fecha de inicio no puede ser en el pasado');
	});

	it('debe rechazar fecha de fin anterior a fecha de inicio', () => {
		const startDate = new Date();
		startDate.setDate(startDate.getDate() + 10);
		const endDate = new Date();
		endDate.setDate(endDate.getDate() + 5);

		const result = validateBookingDates(startDate, endDate);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La fecha de fin debe ser posterior a la fecha de inicio');
	});

	it('debe rechazar fechas iguales', () => {
		const date = new Date();
		date.setDate(date.getDate() + 5);

		const result = validateBookingDates(date, date);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La fecha de fin debe ser posterior a la fecha de inicio');
	});

	it('debe rechazar fecha de inicio más de 1 año en el futuro', () => {
		const startDate = new Date();
		startDate.setFullYear(startDate.getFullYear() + 2);
		const endDate = new Date();
		endDate.setFullYear(endDate.getFullYear() + 2);
		endDate.setDate(endDate.getDate() + 5);

		const result = validateBookingDates(startDate, endDate);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La fecha de inicio no puede ser más de 1 año en el futuro');
	});
});

describe('Validaciones de Número de Viajeros', () => {
	it('debe validar un número válido de viajeros', () => {
		const result = validateNumTravelers(5);
		expect(result.isValid).toBe(true);
		expect(result.errors).toHaveLength(0);
	});

	it('debe validar número como string', () => {
		const result = validateNumTravelers('10');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar 0 viajeros', () => {
		const result = validateNumTravelers(0);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('Debe haber al menos 1 viajero');
	});

	it('debe rechazar número negativo', () => {
		const result = validateNumTravelers(-5);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('Debe haber al menos 1 viajero');
	});

	it('debe rechazar más de 50 viajeros', () => {
		const result = validateNumTravelers(51);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El número máximo de viajeros es 50');
	});

	it('debe rechazar número decimal', () => {
		const result = validateNumTravelers(5.5);
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('El número de viajeros debe ser un número entero');
	});

	it('debe validar 1 viajero (mínimo)', () => {
		const result = validateNumTravelers(1);
		expect(result.isValid).toBe(true);
	});

	it('debe validar 50 viajeros (máximo)', () => {
		const result = validateNumTravelers(50);
		expect(result.isValid).toBe(true);
	});
});

describe('Validaciones de Campos Requeridos', () => {
	it('debe validar un campo con valor', () => {
		const result = validateRequired('valor', 'Campo');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar campo vacío', () => {
		const result = validateRequired('', 'Campo');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('Campo es requerido');
	});

	it('debe rechazar campo null', () => {
		const result = validateRequired(null, 'Campo');
		expect(result.isValid).toBe(false);
	});

	it('debe rechazar campo undefined', () => {
		const result = validateRequired(undefined, 'Campo');
		expect(result.isValid).toBe(false);
	});

	it('debe rechazar string solo con espacios', () => {
		const result = validateRequired('   ', 'Campo');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('Campo no puede estar vacío');
	});
});

describe('Validaciones de URL de Imagen', () => {
	it('debe validar una URL válida', () => {
		const result = validateImageUrl('https://ejemplo.com/imagen.jpg');
		expect(result.isValid).toBe(true);
	});

	it('debe permitir URL vacía (opcional)', () => {
		const result = validateImageUrl('');
		expect(result.isValid).toBe(true);
	});

	it('debe validar diferentes extensiones de imagen', () => {
		expect(validateImageUrl('https://ejemplo.com/foto.png').isValid).toBe(true);
		expect(validateImageUrl('https://ejemplo.com/foto.jpeg').isValid).toBe(true);
		expect(validateImageUrl('https://ejemplo.com/foto.gif').isValid).toBe(true);
		expect(validateImageUrl('https://ejemplo.com/foto.webp').isValid).toBe(true);
	});

	it('debe validar placeholder', () => {
		const result = validateImageUrl('https://placeholder.com/600x400');
		expect(result.isValid).toBe(true);
	});

	it('debe rechazar URL inválida', () => {
		const result = validateImageUrl('no-es-una-url');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La URL de la imagen no es válida');
	});

	it('debe rechazar URL sin extensión de imagen', () => {
		const result = validateImageUrl('https://ejemplo.com/archivo.pdf');
		expect(result.isValid).toBe(false);
		expect(result.errors).toContain('La URL debe apuntar a una imagen válida');
	});
});


