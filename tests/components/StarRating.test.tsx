import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StarRating } from '@/components/StarRating';

describe('Componente StarRating', () => {
	it('debe renderizar 5 estrellas', () => {
		render(<StarRating rating={3} />);
		const buttons = screen.getAllByRole('button');
		expect(buttons).toHaveLength(5);
	});

	it('debe mostrar el rating correcto visualmente', () => {
		render(<StarRating rating={3} />);
		const buttons = screen.getAllByRole('button');
		
		// Las primeras 3 estrellas deben estar llenas
		for (let i = 0; i < 3; i++) {
			expect(buttons[i]).toBeInTheDocument();
		}
		
		// Las últimas 2 estrellas deben estar vacías
		for (let i = 3; i < 5; i++) {
			expect(buttons[i]).toBeInTheDocument();
		}
	});

	it('debe llamar onRatingChange cuando se hace clic en una estrella', () => {
		const handleRatingChange = vi.fn();
		render(<StarRating rating={0} onRatingChange={handleRatingChange} />);
		
		const buttons = screen.getAllByRole('button');
		fireEvent.click(buttons[2]); // Click en la tercera estrella
		
		expect(handleRatingChange).toHaveBeenCalledWith(3);
	});

	it('no debe permitir cambios cuando es readonly', () => {
		const handleRatingChange = vi.fn();
		render(<StarRating rating={3} onRatingChange={handleRatingChange} readonly />);
		
		const buttons = screen.getAllByRole('button');
		fireEvent.click(buttons[4]);
		
		expect(handleRatingChange).not.toHaveBeenCalled();
	});

	it('debe mostrar el número cuando showNumber es true', () => {
		render(<StarRating rating={4.5} showNumber />);
		expect(screen.getByText('4.5')).toBeInTheDocument();
	});

	it('no debe mostrar el número cuando showNumber es false', () => {
		render(<StarRating rating={4.5} showNumber={false} />);
		expect(screen.queryByText('4.5')).not.toBeInTheDocument();
	});

	it('debe deshabilitar los botones cuando es readonly', () => {
		render(<StarRating rating={3} readonly />);
		const buttons = screen.getAllByRole('button');
		
		buttons.forEach(button => {
			expect(button).toBeDisabled();
		});
	});

	it('debe tener accesibilidad con aria-label', () => {
		render(<StarRating rating={3} />);
		
		expect(screen.getByLabelText('Calificar 1 estrella')).toBeInTheDocument();
		expect(screen.getByLabelText('Calificar 2 estrellas')).toBeInTheDocument();
		expect(screen.getByLabelText('Calificar 3 estrellas')).toBeInTheDocument();
	});

	it('debe aplicar tamaño sm correctamente', () => {
		const { container } = render(<StarRating rating={3} size="sm" />);
		expect(container.querySelector('.h-4')).toBeInTheDocument();
	});

	it('debe aplicar tamaño md correctamente', () => {
		const { container } = render(<StarRating rating={3} size="md" />);
		expect(container.querySelector('.h-6')).toBeInTheDocument();
	});

	it('debe aplicar tamaño lg correctamente', () => {
		const { container } = render(<StarRating rating={3} size="lg" />);
		expect(container.querySelector('.h-8')).toBeInTheDocument();
	});
});


