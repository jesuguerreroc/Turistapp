import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('Utilidades - cn (className merge)', () => {
	it('debe combinar clases simples', () => {
		const result = cn('clase1', 'clase2');
		expect(result).toBe('clase1 clase2');
	});

	it('debe combinar clases condicionales', () => {
		const result = cn('clase1', true && 'clase2', false && 'clase3');
		expect(result).toBe('clase1 clase2');
	});

	it('debe fusionar clases de Tailwind conflictivas', () => {
		const result = cn('px-2', 'px-4');
		expect(result).toBe('px-4');
	});

	it('debe manejar undefined y null', () => {
		const result = cn('clase1', undefined, null, 'clase2');
		expect(result).toBe('clase1 clase2');
	});

	it('debe manejar arrays de clases', () => {
		const result = cn(['clase1', 'clase2']);
		expect(result).toBe('clase1 clase2');
	});

	it('debe manejar objetos de clases', () => {
		const result = cn({ clase1: true, clase2: false, clase3: true });
		expect(result).toBe('clase1 clase3');
	});
});


