import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Componente Button', () => {
	it('debe renderizar correctamente', () => {
		render(<Button>Click me</Button>);
		expect(screen.getByText('Click me')).toBeInTheDocument();
	});

	it('debe llamar onClick cuando se hace clic', () => {
		const handleClick = vi.fn();
		render(<Button onClick={handleClick}>Click me</Button>);
		
		fireEvent.click(screen.getByText('Click me'));
		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	it('debe estar deshabilitado cuando disabled es true', () => {
		render(<Button disabled>Click me</Button>);
		const button = screen.getByText('Click me');
		
		expect(button).toBeDisabled();
	});

	it('no debe llamar onClick cuando está deshabilitado', () => {
		const handleClick = vi.fn();
		render(<Button disabled onClick={handleClick}>Click me</Button>);
		
		fireEvent.click(screen.getByText('Click me'));
		expect(handleClick).not.toHaveBeenCalled();
	});

	it('debe aplicar variante default por defecto', () => {
		render(<Button>Click me</Button>);
		const button = screen.getByText('Click me');
		
		expect(button).toHaveClass('bg-primary');
	});

	it('debe aplicar variante destructive', () => {
		render(<Button variant="destructive">Delete</Button>);
		const button = screen.getByText('Delete');
		
		expect(button).toHaveClass('bg-destructive');
	});

	it('debe aplicar variante outline', () => {
		render(<Button variant="outline">Cancel</Button>);
		const button = screen.getByText('Cancel');
		
		expect(button).toHaveClass('border');
	});

	it('debe aplicar variante secondary', () => {
		render(<Button variant="secondary">Secondary</Button>);
		const button = screen.getByText('Secondary');
		
		expect(button).toHaveClass('bg-secondary');
	});

	it('debe aplicar variante ghost', () => {
		render(<Button variant="ghost">Ghost</Button>);
		const button = screen.getByText('Ghost');
		
		expect(button).toHaveClass('hover:bg-accent');
	});

	it('debe aplicar variante link', () => {
		render(<Button variant="link">Link</Button>);
		const button = screen.getByText('Link');
		
		expect(button).toHaveClass('text-primary');
		expect(button).toHaveClass('underline-offset-4');
	});

	it('debe aplicar tamaño sm', () => {
		render(<Button size="sm">Small</Button>);
		const button = screen.getByText('Small');
		
		expect(button).toHaveClass('h-9');
	});

	it('debe aplicar tamaño lg', () => {
		render(<Button size="lg">Large</Button>);
		const button = screen.getByText('Large');
		
		expect(button).toHaveClass('h-11');
	});

	it('debe aplicar tamaño icon', () => {
		render(<Button size="icon">🔍</Button>);
		const button = screen.getByText('🔍');
		
		expect(button).toHaveClass('h-10');
		expect(button).toHaveClass('w-10');
	});

	it('debe aceptar className personalizado', () => {
		render(<Button className="custom-class">Custom</Button>);
		const button = screen.getByText('Custom');
		
		expect(button).toHaveClass('custom-class');
	});

	it('debe mantener las clases base con className personalizado', () => {
		render(<Button className="custom-class">Custom</Button>);
		const button = screen.getByText('Custom');
		
		expect(button).toHaveClass('inline-flex');
		expect(button).toHaveClass('items-center');
	});

	it('debe renderizar tipo button por defecto', () => {
		render(<Button>Button</Button>);
		const button = screen.getByText('Button');
		
		expect(button.tagName).toBe('BUTTON');
	});
});


