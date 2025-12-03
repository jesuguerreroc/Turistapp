import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider, useCart, CartItem } from '@/contexts/CartContext';
import { mockDestination, mockAccommodation } from '../__mocks__/supabase';

// Componente de prueba
function TestCartComponent() {
	const { items, addToCart, removeFromCart, clearCart, total } = useCart();

	const mockCartItem: CartItem = {
		destinationId: mockDestination.id,
		destination: mockDestination,
		startDate: new Date('2024-12-01'),
		endDate: new Date('2024-12-05'),
		numTravelers: 2,
		accommodation: mockAccommodation,
		transport: null,
		activities: [],
		totalPrice: 600.0,
	};

	return (
		<div>
			<div data-testid="cart-count">Items: {items.length}</div>
			<div data-testid="cart-total">Total: ${total.toFixed(2)}</div>
			
			<button onClick={() => addToCart(mockCartItem)}>
				Add to Cart
			</button>
			
			{items.length > 0 && (
				<>
					<button onClick={() => removeFromCart(0)}>
						Remove First
					</button>
					<button onClick={clearCart}>
						Clear Cart
					</button>
				</>
			)}

			<div data-testid="cart-items">
				{items.map((item, index) => (
					<div key={index} data-testid={`cart-item-${index}`}>
						<span>{item.destination.name}</span>
						<span>${item.totalPrice}</span>
					</div>
				))}
			</div>
		</div>
	);
}

describe('CartContext - Integración', () => {
	beforeEach(() => {
		// No hay mocks adicionales necesarios para Cart
	});

	it('debe iniciar con carrito vacío', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 0');
		expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $0.00');
	});

	it('debe agregar items al carrito correctamente', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		const addButton = screen.getByText('Add to Cart');

		// Agregar un item
		fireEvent.click(addButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 1');
		expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $600.00');
		expect(screen.getByTestId('cart-item-0')).toHaveTextContent('Cancún, México');
	});

	it('debe agregar múltiples items y calcular total correctamente', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		const addButton = screen.getByText('Add to Cart');

		// Agregar tres items
		fireEvent.click(addButton);
		fireEvent.click(addButton);
		fireEvent.click(addButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 3');
		expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $1800.00');
	});

	it('debe eliminar items del carrito', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		const addButton = screen.getByText('Add to Cart');

		// Agregar dos items
		fireEvent.click(addButton);
		fireEvent.click(addButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 2');

		// Eliminar el primero
		const removeButton = screen.getByText('Remove First');
		fireEvent.click(removeButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 1');
		expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $600.00');
	});

	it('debe limpiar el carrito completamente', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		const addButton = screen.getByText('Add to Cart');

		// Agregar items
		fireEvent.click(addButton);
		fireEvent.click(addButton);
		fireEvent.click(addButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 3');

		// Limpiar carrito
		const clearButton = screen.getByText('Clear Cart');
		fireEvent.click(clearButton);

		expect(screen.getByTestId('cart-count')).toHaveTextContent('Items: 0');
		expect(screen.getByTestId('cart-total')).toHaveTextContent('Total: $0.00');
	});

	it('debe mantener el orden de los items agregados', () => {
		render(
			<CartProvider>
				<TestCartComponent />
			</CartProvider>
		);

		const addButton = screen.getByText('Add to Cart');

		// Agregar items
		fireEvent.click(addButton);
		fireEvent.click(addButton);

		// Verificar que hay dos items
		expect(screen.getByTestId('cart-item-0')).toBeInTheDocument();
		expect(screen.getByTestId('cart-item-1')).toBeInTheDocument();
	});

	it('debe lanzar error cuando useCart se usa fuera del provider', () => {
		const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

		expect(() => {
			render(<TestCartComponent />);
		}).toThrow('useCart must be used within a CartProvider');

		consoleSpy.mockRestore();
	});
});


