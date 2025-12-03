import { vi } from 'vitest';
import { mockUser, mockDestination, mockAccommodation } from '../__mocks__/supabase';

// Mock de Supabase - debe estar fuera de los tests individuales
export const setupSupabaseMock = () => {
	vi.mock('@/integrations/supabase/client', () => ({
		supabase: {
			auth: {
				getSession: vi.fn().mockResolvedValue({
					data: { session: { user: mockUser } },
					error: null,
				}),
				getUser: vi.fn().mockResolvedValue({
					data: { user: mockUser },
					error: null,
				}),
				signOut: vi.fn().mockResolvedValue({ error: null }),
				onAuthStateChange: vi.fn(() => ({
					data: { subscription: { unsubscribe: vi.fn() } },
				})),
			},
			from: vi.fn(() => ({
				select: vi.fn().mockReturnThis(),
				insert: vi.fn().mockReturnThis(),
				update: vi.fn().mockReturnThis(),
				delete: vi.fn().mockReturnThis(),
				eq: vi.fn().mockReturnThis(),
				single: vi.fn().mockResolvedValue({
					data: mockDestination,
					error: null,
				}),
				then: vi.fn((resolve) => {
					return Promise.resolve({
						data: [mockDestination],
						error: null,
					}).then(resolve);
				}),
			})),
		},
	}));

	vi.mock('@/lib/supabase-helpers', () => ({
		getCurrentUserProfile: vi.fn().mockResolvedValue({
			id: 'user-123',
			full_name: 'Usuario Test',
			phone: null,
		}),
		getUserRoles: vi.fn().mockResolvedValue(['user']),
		isAdmin: vi.fn().mockResolvedValue(false),
	}));
};


