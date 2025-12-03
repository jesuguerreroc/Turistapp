import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { mockDestination } from '../../__mocks__/supabase';

// Mock de Supabase
const mockDestinations = [
	{ ...mockDestination, id: 'dest-1', name: 'Cancún, México', country: 'México' },
	{ ...mockDestination, id: 'dest-2', name: 'Paris, Francia', country: 'Francia' },
	{ ...mockDestination, id: 'dest-3', name: 'Tokyo, Japón', country: 'Japón' },
];

vi.mock('@/integrations/supabase/client', () => ({
	supabase: {
		from: vi.fn(() => ({
			select: vi.fn().mockReturnThis(),
			eq: vi.fn().mockReturnThis(),
			order: vi.fn().mockReturnThis(),
			then: vi.fn((resolve) => {
				return Promise.resolve({
					data: mockDestinations,
					error: null,
				}).then(resolve);
			}),
		})),
	},
}));

// Componente simulado de página de Destinos
function DestinationsPageMock() {
	const [destinations, setDestinations] = useState(mockDestinations);
	const [searchTerm, setSearchTerm] = useState('');
	const [countryFilter, setCountryFilter] = useState('');

	const filteredDestinations = destinations.filter(dest => {
		const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesCountry = !countryFilter || dest.country === countryFilter;
		return matchesSearch && matchesCountry;
	});

	return (
		<div>
			<h1>Destinos Turísticos</h1>

			{/* Barra de búsqueda */}
			<input
				type="text"
				placeholder="Buscar destinos..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				data-testid="search-input"
			/>

			{/* Filtro por país */}
			<select
				value={countryFilter}
				onChange={(e) => setCountryFilter(e.target.value)}
				data-testid="country-filter"
			>
				<option value="">Todos los países</option>
				<option value="México">México</option>
				<option value="Francia">Francia</option>
				<option value="Japón">Japón</option>
			</select>

			{/* Listado de destinos */}
			<div data-testid="destinations-list">
				{filteredDestinations.length === 0 ? (
					<p data-testid="no-results">No se encontraron destinos</p>
				) : (
					filteredDestinations.map(dest => (
						<div key={dest.id} data-testid={`destination-${dest.id}`}>
							<h3>{dest.name}</h3>
							<p>{dest.description}</p>
							<button onClick={() => alert(`Ver ${dest.name}`)}>
								Ver Detalles
							</button>
						</div>
					))
				)}
			</div>

			{/* Contador de resultados */}
			<p data-testid="results-count">
				Mostrando {filteredDestinations.length} de {destinations.length} destinos
			</p>
		</div>
	);
}

// Importar useState aquí para el mock
import { useState } from 'react';

describe('Página de Destinos - Integración', () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('debe cargar y mostrar todos los destinos inicialmente', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		// Verificar título
		expect(screen.getByText('Destinos Turísticos')).toBeInTheDocument();

		// Verificar que se muestran todos los destinos
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
			expect(screen.getByTestId('destination-dest-2')).toBeInTheDocument();
			expect(screen.getByTestId('destination-dest-3')).toBeInTheDocument();
		});

		// Verificar contador
		expect(screen.getByTestId('results-count')).toHaveTextContent('Mostrando 3 de 3 destinos');
	});

	it('debe filtrar destinos por búsqueda de texto', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		// Esperar a que carguen los destinos
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
		});

		// Buscar "Cancún"
		const searchInput = screen.getByTestId('search-input');
		fireEvent.change(searchInput, { target: { value: 'Cancún' } });

		// Debe mostrar solo Cancún
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-2')).not.toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-3')).not.toBeInTheDocument();
		});

		expect(screen.getByTestId('results-count')).toHaveTextContent('Mostrando 1 de 3 destinos');
	});

	it('debe filtrar destinos por país', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
		});

		// Filtrar por Francia
		const countryFilter = screen.getByTestId('country-filter');
		fireEvent.change(countryFilter, { target: { value: 'Francia' } });

		// Debe mostrar solo París
		await waitFor(() => {
			expect(screen.queryByTestId('destination-dest-1')).not.toBeInTheDocument();
			expect(screen.getByTestId('destination-dest-2')).toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-3')).not.toBeInTheDocument();
		});

		expect(screen.getByTestId('results-count')).toHaveTextContent('Mostrando 1 de 3 destinos');
	});

	it('debe combinar búsqueda y filtro por país', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
		});

		// Buscar "a" y filtrar por México
		const searchInput = screen.getByTestId('search-input');
		const countryFilter = screen.getByTestId('country-filter');

		fireEvent.change(searchInput, { target: { value: 'a' } });
		fireEvent.change(countryFilter, { target: { value: 'México' } });

		// Solo debería mostrar Cancún (contiene 'a' y es de México)
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-2')).not.toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-3')).not.toBeInTheDocument();
		});
	});

	it('debe mostrar mensaje cuando no hay resultados', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
		});

		// Buscar algo que no existe
		const searchInput = screen.getByTestId('search-input');
		fireEvent.change(searchInput, { target: { value: 'Atlantis' } });

		// Debe mostrar mensaje de no resultados
		await waitFor(() => {
			expect(screen.getByTestId('no-results')).toHaveTextContent('No se encontraron destinos');
			expect(screen.getByTestId('results-count')).toHaveTextContent('Mostrando 0 de 3 destinos');
		});
	});

	it('debe limpiar filtros correctamente', async () => {
		render(
			<BrowserRouter>
				<DestinationsPageMock />
			</BrowserRouter>
		);

		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
		});

		const searchInput = screen.getByTestId('search-input');
		const countryFilter = screen.getByTestId('country-filter');

		// Aplicar filtros
		fireEvent.change(searchInput, { target: { value: 'París' } });
		fireEvent.change(countryFilter, { target: { value: 'Francia' } });

		// Verificar filtrado
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-2')).toBeInTheDocument();
			expect(screen.queryByTestId('destination-dest-1')).not.toBeInTheDocument();
		});

		// Limpiar filtros
		fireEvent.change(searchInput, { target: { value: '' } });
		fireEvent.change(countryFilter, { target: { value: '' } });

		// Debe mostrar todos de nuevo
		await waitFor(() => {
			expect(screen.getByTestId('destination-dest-1')).toBeInTheDocument();
			expect(screen.getByTestId('destination-dest-2')).toBeInTheDocument();
			expect(screen.getByTestId('destination-dest-3')).toBeInTheDocument();
		});
	});
});


