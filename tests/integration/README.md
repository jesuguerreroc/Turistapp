# 🔗 Pruebas de Integración

Este directorio contiene las pruebas de integración que verifican que múltiples componentes y módulos trabajen correctamente juntos.

---

## 📂 Estructura

```
integration/
├── AuthContext.test.tsx           # Pruebas del contexto de autenticación
├── CartContext.test.tsx           # Pruebas del contexto del carrito
│
├── user-flows/                    # Flujos completos de usuario
│   └── booking-flow.test.tsx      # Flujo de reserva completo
│
└── pages/                         # Pruebas de páginas completas
    └── Destinations.integration.test.tsx
```

---

## 🚀 Ejecutar Pruebas

```bash
# Todas las pruebas de integración
npm run test:integration

# Con watch mode
npm test -- tests/integration

# Archivo específico
npm test -- tests/integration/AuthContext.test.tsx

# Con UI
npm run test:ui
```

---

## 📝 Tipos de Pruebas

### 1. Contextos (`AuthContext.test.tsx`, `CartContext.test.tsx`)

**¿Qué prueban?**
- Carga de datos
- Actualización de estado
- Interacción con Supabase
- Manejo de errores

**Ejemplo:**
```typescript
it('debe cargar y mostrar datos del usuario autenticado', async () => {
  render(
    <AuthProvider>
      <TestComponent />
    </AuthProvider>
  );

  await waitFor(() => {
    expect(screen.getByTestId('user-email')).toHaveTextContent('test@example.com');
  });
});
```

### 2. Flujos de Usuario (`user-flows/`)

**¿Qué prueban?**
- Flujos completos de principio a fin
- Múltiples pasos del usuario
- Interacción entre componentes
- Navegación y estado global

**Ejemplo:**
```typescript
it('debe completar el flujo completo de reserva', async () => {
  // 1. Ver destino
  // 2. Seleccionar fechas
  // 3. Agregar al carrito
  // 4. Ver resumen
  // 5. Proceder al checkout
});
```

### 3. Páginas Completas (`pages/`)

**¿Qué prueban?**
- Funcionalidad completa de una página
- Filtrado y búsqueda
- Carga de datos
- Interacciones del usuario

**Ejemplo:**
```typescript
it('debe filtrar destinos por búsqueda y país', async () => {
  render(<DestinationsPage />);
  
  fireEvent.change(searchInput, { target: { value: 'Cancún' } });
  fireEvent.change(countryFilter, { target: { value: 'México' } });
  
  expect(screen.getByText('Cancún, México')).toBeInTheDocument();
});
```

---

## 🛠️ Mocks

Los mocks están en `tests/__mocks__/supabase.ts`:

```typescript
import { mockUser, mockDestination, createMockSupabaseClient } from '../__mocks__/supabase';
```

**Mocks disponibles:**
- `mockUser` - Usuario de prueba
- `mockDestination` - Destino de prueba
- `mockAccommodation` - Hospedaje de prueba
- `mockBooking` - Reserva de prueba
- `createMockSupabaseClient()` - Cliente Supabase completo mockeado

---

## ✅ Mejores Prácticas

### 1. Usa waitFor para operaciones asíncronas

```typescript
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});
```

### 2. Limpia entre tests

```typescript
beforeEach(() => {
  vi.clearAllMocks();
});
```

### 3. Usa data-testid para elementos importantes

```tsx
<div data-testid="user-email">{user.email}</div>
```

```typescript
expect(screen.getByTestId('user-email')).toHaveTextContent('test@example.com');
```

### 4. Prueba comportamiento, no implementación

✅ **Bien:**
```typescript
expect(screen.getByText('Items: 3')).toBeInTheDocument();
```

❌ **Mal:**
```typescript
expect(component.state.items).toHaveLength(3);
```

---

## 📖 Documentación Completa

Ver [GUIA_PRUEBAS_INTEGRACION.md](../../GUIA_PRUEBAS_INTEGRACION.md) para:
- Guía completa
- Más ejemplos
- Debugging
- Mejores prácticas detalladas

---

## 🎯 Agregar Nuevas Pruebas

### Para un nuevo Contexto:

1. Crear archivo: `tests/integration/MiContexto.test.tsx`
2. Importar el contexto: `import { MiProvider, useMi } from '@/contexts/MiContexto'`
3. Crear componente de prueba
4. Escribir tests

### Para un nuevo Flujo:

1. Crear archivo: `tests/integration/user-flows/mi-flujo.test.tsx`
2. Simular el flujo completo del usuario
3. Verificar cada paso

### Para una nueva Página:

1. Crear archivo: `tests/integration/pages/MiPagina.integration.test.tsx`
2. Mockear datos necesarios
3. Probar funcionalidad completa

---

**Total de pruebas de integración:** 20+

**Ejecutar:** `npm run test:integration`


