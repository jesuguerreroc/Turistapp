import { vi } from 'vitest';

// Mock de datos de prueba
export const mockUser = {
	id: 'user-123',
	email: 'test@example.com',
	user_metadata: {
		full_name: 'Usuario Test',
	},
	created_at: '2024-01-01T00:00:00Z',
};

export const mockDestination = {
	id: 'dest-1',
	name: 'Cancún, México',
	description: 'Hermosas playas',
	country: 'México',
	city: 'Cancún',
	image_url: 'https://example.com/cancun.jpg',
	is_active: true,
	is_featured: true,
	created_at: '2024-01-01T00:00:00Z',
};

export const mockAccommodation = {
	id: 'acc-1',
	destination_id: 'dest-1',
	name: 'Hotel Paradise',
	type: 'hotel',
	description: 'Hotel de lujo',
	price_per_night: 150.0,
	capacity: 2,
	amenities: ['WiFi', 'Piscina'],
	is_available: true,
};

export const mockBooking = {
	id: 'booking-1',
	user_id: 'user-123',
	destination_id: 'dest-1',
	accommodation_id: 'acc-1',
	start_date: '2024-12-01',
	end_date: '2024-12-05',
	num_travelers: 2,
	total_price: 600.0,
	status: 'confirmed',
	payment_status: 'paid',
};

// Mock de Supabase Client
export const createMockSupabaseClient = () => {
	const mockAuth = {
		getSession: vi.fn().mockResolvedValue({
			data: {
				session: {
					user: mockUser,
					access_token: 'mock-token',
				},
			},
			error: null,
		}),
		getUser: vi.fn().mockResolvedValue({
			data: { user: mockUser },
			error: null,
		}),
		signUp: vi.fn().mockResolvedValue({
			data: {
				user: mockUser,
				session: { access_token: 'mock-token' },
			},
			error: null,
		}),
		signInWithPassword: vi.fn().mockResolvedValue({
			data: {
				user: mockUser,
				session: { access_token: 'mock-token' },
			},
			error: null,
		}),
		signOut: vi.fn().mockResolvedValue({
			error: null,
		}),
		onAuthStateChange: vi.fn().mockReturnValue({
			data: { subscription: { unsubscribe: vi.fn() } },
		}),
	};

	const mockFrom = vi.fn((table: string) => ({
		select: vi.fn().mockReturnThis(),
		insert: vi.fn().mockReturnThis(),
		update: vi.fn().mockReturnThis(),
		delete: vi.fn().mockReturnThis(),
		eq: vi.fn().mockReturnThis(),
		single: vi.fn().mockResolvedValue({
			data: table === 'destinations' ? mockDestination : null,
			error: null,
		}),
		then: vi.fn((resolve) => {
			let data;
			switch (table) {
				case 'destinations':
					data = [mockDestination];
					break;
				case 'accommodations':
					data = [mockAccommodation];
					break;
				case 'bookings':
					data = [mockBooking];
					break;
				default:
					data = [];
			}
			return Promise.resolve({ data, error: null }).then(resolve);
		}),
	}));

	return {
		auth: mockAuth,
		from: mockFrom,
	};
};

// Mock del módulo de Supabase
export const mockSupabase = createMockSupabaseClient();

// Helper para mockear Supabase en tests
export const setupSupabaseMock = () => {
	vi.mock('@/integrations/supabase/client', () => ({
		supabase: mockSupabase,
	}));
};

// Helper para resetear mocks
export const resetSupabaseMocks = () => {
	vi.clearAllMocks();
};


