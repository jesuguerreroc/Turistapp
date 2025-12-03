import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { mockUser, resetSupabaseMocks } from '../__mocks__/supabase';

// Mock de Supabase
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
	},
}));

// Mock de supabase-helpers
vi.mock('@/lib/supabase-helpers', () => ({
	getCurrentUserProfile: vi.fn().mockResolvedValue({
		id: 'user-123',
		full_name: 'Usuario Test',
		phone: null,
	}),
	getUserRoles: vi.fn().mockResolvedValue(['user']),
	isAdmin: vi.fn().mockResolvedValue(false),
}));

// Componente de prueba para usar el contexto
function TestComponent() {
	const { user, profile, loading, isAdminUser } = useAuth();

	if (loading) {
		return <div>Loading...</div>;
	}

	return (
		<div>
			<div data-testid="user-email">{user?.email || 'No user'}</div>
			<div data-testid="profile-name">{profile?.full_name || 'No profile'}</div>
			<div data-testid="is-admin">{isAdminUser ? 'Admin' : 'Not admin'}</div>
		</div>
	);
}

describe('AuthContext - Integración', () => {
	beforeEach(() => {
		resetSupabaseMocks();
		vi.clearAllMocks();
	});

	it('debe cargar y mostrar datos del usuario autenticado', async () => {
		render(
			<AuthProvider>
				<TestComponent />
			</AuthProvider>
		);

		// Debe mostrar loading inicialmente
		expect(screen.getByText('Loading...')).toBeInTheDocument();

		// Esperar a que cargue
		await waitFor(() => {
			expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
		});

		// Verificar que se muestran los datos del usuario
		expect(screen.getByTestId('user-email')).toHaveTextContent('test@example.com');
		expect(screen.getByTestId('profile-name')).toHaveTextContent('Usuario Test');
	});

	it('debe identificar correctamente si el usuario es admin', async () => {
		render(
			<AuthProvider>
				<TestComponent />
			</AuthProvider>
		);

		await waitFor(() => {
			expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
		});

		expect(screen.getByTestId('is-admin')).toHaveTextContent('Not admin');
	});

	it('debe manejar estado cuando no hay usuario', async () => {
		// Mock sin usuario
		vi.mocked(require('@/integrations/supabase/client').supabase.auth.getSession).mockResolvedValueOnce({
			data: { session: null },
			error: null,
		});

		render(
			<AuthProvider>
				<TestComponent />
			</AuthProvider>
		);

		await waitFor(() => {
			expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
		});

		expect(screen.getByTestId('user-email')).toHaveTextContent('No user');
		expect(screen.getByTestId('profile-name')).toHaveTextContent('No profile');
	});

	it('debe lanzar error cuando useAuth se usa fuera del provider', () => {
		// Suprimir error de consola en este test
		const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

		expect(() => {
			render(<TestComponent />);
		}).toThrow('useAuth debe ser usado dentro de un AuthProvider');

		consoleSpy.mockRestore();
	});
});


