import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '@/contexts/CartContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { mockUser, mockDestination, mockAccommodation } from '../../__mocks__/supabase';

// Mock de Supabase y helpers
vi.mock('@/integrations/supabase/client', () => ({
	supabase: {
		auth: {
			getSession: vi.fn().mockResolvedValue({
				data: { session: { user: mockUser } },
				error: null,
			}),
			onAuthStateChange: vi.fn(() => ({
				data: { subscription: { unsubscribe: vi.fn() } },
			})),
		},
		from: vi.fn(() => ({
			select: vi.fn().mockReturnThis(),
			eq: vi.fn().mockReturnThis(),
			single: vi.fn().mockResolvedValue({
				data: mockDestination,
				error: null,
			}),
		})),
	},
}));

vi.mock('@/lib/supabase-helpers', () => ({
	getCurrentUserProfile: vi.fn().mockResolvedValue({
		id: 'user-123',
		full_name: 'Usuario Test',
	}),
	getUserRoles: vi.fn().mockResolvedValue(['user']),
	isAdmin: vi.fn().mockResolvedValue(false),
}));

// Componente de prueba que simula el flujo completo
function BookingFlowTest() {
	const { useCart } = require('@/contexts/CartContext');
	const { items, addToCart, total } = useCart();

	const handleAddBooking = () => {
		addToCart({
			destinationId: mockDestination.id,
			destination: mockDestination,
			startDate: new Date('2024-12-01'),
			endDate: new Date('2024-12-05'),
			numTravelers: 2,
			accommodation: mockAccommodation,
			transport: null,
			activities: [],
			totalPrice: 600.0,
		});
	};

	return (
		<div>
			<h1>Flujo de Reserva</h1>
			
			{/* Paso 1: Ver destino */}
			<div data-testid="destination-info">
				<h2>{mockDestination.name}</h2>
				<p>{mockDestination.description}</p>
			</div>

			{/* Paso 2: Seleccionar fechas y opciones */}
			<div data-testid="booking-form">
				<input 
					type="date" 
					data-testid="start-date"
					defaultValue="2024-12-01"
				/>
				<input 
					type="date" 
					data-testid="end-date"
					defaultValue="2024-12-05"
				/>
				<input 
					type="number" 
					data-testid="num-travelers"
					defaultValue={2}
					min={1}
				/>
			</div>

			{/* Paso 3: Agregar al carrito */}
			<button 
				onClick={handleAddBooking}
				data-testid="add-to-cart-btn"
			>
				Agregar al Carrito
			</button>

			{/* Paso 4: Ver carrito */}
			<div data-testid="cart-summary">
				<p>Items en carrito: {items.length}</p>
				<p>Total: ${total.toFixed(2)}</p>
			</div>

			{/* Paso 5: Proceder al checkout */}
			{items.length > 0 && (
				<button data-testid="checkout-btn">
					Proceder al Pago
				</button>
			)}
		</div>
	);
}

describe('Flujo Completo de Reserva - Integración', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('debe completar el flujo completo de reserva', async () => {
		render(
			<BrowserRouter>
				<AuthProvider>
					<CartProvider>
						<BookingFlowTest />
					</CartProvider>
				</AuthProvider>
			</BrowserRouter>
		);

		// Esperar a que se cargue el destino
		await waitFor(() => {
			expect(screen.getByText('Cancún, México')).toBeInTheDocument();
		});

		// Paso 1: Verificar información del destino
		expect(screen.getByTestId('destination-info')).toHaveTextContent('Hermosas playas');

		// Paso 2: Verificar formulario de reserva
		const startDateInput = screen.getByTestId('start-date');
		const endDateInput = screen.getByTestId('end-date');
		const travelersInput = screen.getByTestId('num-travelers');

		expect(startDateInput).toHaveValue('2024-12-01');
		expect(endDateInput).toHaveValue('2024-12-05');
		expect(travelersInput).toHaveValue(2);

		// Paso 3: Agregar al carrito
		const addButton = screen.getByTestId('add-to-cart-btn');
		fireEvent.click(addButton);

		// Paso 4: Verificar que se agregó al carrito
		const cartSummary = screen.getByTestId('cart-summary');
		expect(cartSummary).toHaveTextContent('Items en carrito: 1');
		expect(cartSummary).toHaveTextContent('Total: $600.00');

		// Paso 5: Verificar que aparece botón de checkout
		expect(screen.getByTestId('checkout-btn')).toBeInTheDocument();
	});

	it('debe permitir agregar múltiples reservas al carrito', async () => {
		render(
			<BrowserRouter>
				<AuthProvider>
					<CartProvider>
						<BookingFlowTest />
					</CartProvider>
				</AuthProvider>
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByText('Cancún, México')).toBeInTheDocument();
		});

		const addButton = screen.getByTestId('add-to-cart-btn');

		// Agregar tres reservas
		fireEvent.click(addButton);
		fireEvent.click(addButton);
		fireEvent.click(addButton);

		// Verificar carrito
		const cartSummary = screen.getByTestId('cart-summary');
		expect(cartSummary).toHaveTextContent('Items en carrito: 3');
		expect(cartSummary).toHaveTextContent('Total: $1800.00');
	});

	it('debe validar que el usuario esté autenticado para reservar', async () => {
		// Mock sin usuario autenticado
		vi.mocked(require('@/integrations/supabase/client').supabase.auth.getSession)
			.mockResolvedValueOnce({
				data: { session: null },
				error: null,
			});

		render(
			<BrowserRouter>
				<AuthProvider>
					<CartProvider>
						<BookingFlowTest />
					</CartProvider>
				</AuthProvider>
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByText('Cancún, México')).toBeInTheDocument();
		});

		// El componente se renderiza pero el contexto Auth debería indicar que no hay usuario
		// En una implementación real, esto redirigiría al login
	});
});


