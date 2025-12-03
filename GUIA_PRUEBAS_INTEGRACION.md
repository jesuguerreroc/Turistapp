# 🔗 Guía de Pruebas de Integración - TuristApp

Las pruebas de integración verifican que múltiples componentes y módulos trabajen correctamente juntos.

---

## 📋 Índice

1. [¿Qué son las Pruebas de Integración?](#qué-son-las-pruebas-de-integración)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Configuración](#configuración)
4. [Tipos de Pruebas de Integración](#tipos-de-pruebas-de-integración)
5. [Ejecutar las Pruebas](#ejecutar-las-pruebas)
6. [Ejemplos](#ejemplos)
7. [Mejores Prácticas](#mejores-prácticas)

---

## 🤔 ¿Qué son las Pruebas de Integración?

### Diferencias con otros tipos de pruebas

| Tipo | ¿Qué Prueba? | Alcance | Velocidad |
|------|--------------|---------|-----------|
| **Unitarias** | Función/componente aislado | Pequeño | Muy rápida |
| **Integración** | Múltiples componentes juntos | Mediano | Rápida |
| **E2E** | Aplicación completa | Grande | Lenta |

### ¿Cuándo usar pruebas de integración?

✅ **Usar cuando:**
- Múltiples componentes interactúan
- Contextos y providers trabajan juntos
- Flujos de usuario que involucran varios pasos
- Integración con APIs (mockeadas)

❌ **No usar cuando:**
- Probar una función simple (usar unitarias)
- Probar UI completa con navegador real (usar E2E)

---

## 📁 Estructura del Proyecto

```
tests/
├── __mocks__/
│   └── supabase.ts               # Mocks de Supabase y datos de prueba
│
├── integration/
│   ├── AuthContext.test.tsx      # Pruebas del contexto Auth
│   ├── CartContext.test.tsx      # Pruebas del contexto Cart
│   │
│   ├── user-flows/               # Flujos completos de usuario
│   │   └── booking-flow.test.tsx
│   │
│   └── pages/                    # Pruebas de páginas completas
│       └── Destinations.integration.test.tsx
│
└── setup.ts                      # Configuración global
```

---

## ⚙️ Configuración

### 1. Scripts de NPM

```bash
# Todas las pruebas
npm test

# Solo pruebas de integración
npm run test:integration

# Solo pruebas unitarias
npm run test:unit

# Solo pruebas de componentes
npm run test:components

# Con interfaz gráfica
npm run test:ui

# Con cobertura
npm run test:coverage
```

### 2. Configuración de Vitest

Ya está configurado en `vite.config.ts`:

```typescript
test: {
  globals: true,
  environment: "jsdom",
  setupFiles: "./tests/setup.ts",
  include: ["tests/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
}
```

### 3. Setup Global

El archivo `tests/setup.ts` incluye:
- Matchers de Testing Library
- Cleanup automático
- Mocks de APIs del navegador (matchMedia, IntersectionObserver, etc.)

---

## 🧪 Tipos de Pruebas de Integración

### 1. Pruebas de Contextos

**Objetivo:** Verificar que los contextos (Auth, Cart) funcionen correctamente.

**Archivo:** `tests/integration/AuthContext.test.tsx`

```typescript
describe('AuthContext - Integración', () => {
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
});
```

**¿Qué prueba?**
- Carga de datos del usuario
- Estado de autenticación
- Interacción con Supabase (mockeada)
- Manejo de errores

### 2. Pruebas de Flujos de Usuario

**Objetivo:** Verificar flujos completos de usuario de principio a fin.

**Archivo:** `tests/integration/user-flows/booking-flow.test.tsx`

```typescript
it('debe completar el flujo completo de reserva', async () => {
  // 1. Ver destino
  // 2. Seleccionar fechas
  // 3. Agregar al carrito
  // 4. Ver resumen
  // 5. Proceder al checkout
});
```

**¿Qué prueba?**
- Flujo completo de reserva
- Interacción entre múltiples componentes
- Cambio de estado a través de contextos
- Validaciones en múltiples pasos

### 3. Pruebas de Páginas Completas

**Objetivo:** Verificar que páginas completas funcionen con todos sus elementos.

**Archivo:** `tests/integration/pages/Destinations.integration.test.tsx`

```typescript
it('debe filtrar destinos por búsqueda y país', async () => {
  // Cargar página
  // Aplicar filtros
  // Verificar resultados
  // Combinar múltiples filtros
});
```

**¿Qué prueba?**
- Carga de datos
- Filtrado y búsqueda
- Interacción usuario-UI
- Estado de la página completa

---

## 🚀 Ejecutar las Pruebas

### Comando Básico

```bash
npm run test:integration
```

### Comando con Watch Mode

```bash
npm test -- tests/integration
```

### Comando con UI

```bash
npm run test:ui
```

Luego navega a `http://localhost:51204/__vitest__/`

### Ejecutar Archivo Específico

```bash
# Solo AuthContext
npm test -- tests/integration/AuthContext.test.tsx

# Solo flujos de usuario
npm test -- tests/integration/user-flows

# Solo páginas
npm test -- tests/integration/pages
```

---

## 📝 Ejemplos

### Ejemplo 1: Probar Contexto Simple

```typescript
import { render, screen } from '@testing-library/react';
import { CartProvider, useCart } from '@/contexts/CartContext';

function TestComponent() {
  const { items, addToCart, total } = useCart();
  
  return (
    <div>
      <div data-testid="count">{items.length}</div>
      <div data-testid="total">${total}</div>
      <button onClick={() => addToCart(mockItem)}>Add</button>
    </div>
  );
}

it('debe agregar items al carrito', () => {
  render(
    <CartProvider>
      <TestComponent />
    </CartProvider>
  );

  fireEvent.click(screen.getByText('Add'));
  
  expect(screen.getByTestId('count')).toHaveTextContent('1');
});
```

### Ejemplo 2: Probar Flujo con Múltiples Pasos

```typescript
it('debe completar flujo de login y navegación', async () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  );

  // Paso 1: Login
  fireEvent.change(screen.getByLabelText('Email'), {
    target: { value: 'test@example.com' }
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: 'password123' }
  });
  fireEvent.click(screen.getByText('Iniciar Sesión'));

  // Paso 2: Verificar redirección
  await waitFor(() => {
    expect(screen.getByText('Bienvenido')).toBeInTheDocument();
  });

  // Paso 3: Navegar a destinos
  fireEvent.click(screen.getByText('Destinos'));

  // Paso 4: Verificar carga de destinos
  await waitFor(() => {
    expect(screen.getByText('Cancún, México')).toBeInTheDocument();
  });
});
```

### Ejemplo 3: Probar con Mocks de Supabase

```typescript
import { mockDestination } from '../__mocks__/supabase';

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn().mockResolvedValue({
        data: [mockDestination],
        error: null,
      }),
    })),
  },
}));

it('debe cargar destinos desde Supabase', async () => {
  render(<DestinationsPage />);

  await waitFor(() => {
    expect(screen.getByText('Cancún, México')).toBeInTheDocument();
  });
});
```

---

## ✅ Mejores Prácticas

### 1. Usar Datos de Prueba Consistentes

✅ **Hacer:**
```typescript
import { mockUser, mockDestination } from '../__mocks__/supabase';

// Usar los mocks centralizados
const user = mockUser;
```

❌ **Evitar:**
```typescript
// Crear datos inline
const user = { id: '123', email: 'test@test.com' };
```

### 2. Aislar y Limpiar Entre Tests

✅ **Hacer:**
```typescript
beforeEach(() => {
  vi.clearAllMocks();
  resetSupabaseMocks();
});
```

### 3. Usar waitFor para Operaciones Asíncronas

✅ **Hacer:**
```typescript
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});
```

❌ **Evitar:**
```typescript
// Sin esperar
expect(screen.getByText('Loaded')).toBeInTheDocument();
```

### 4. Probar Comportamiento, No Implementación

✅ **Hacer:**
```typescript
// Probar que el usuario ve el resultado correcto
expect(screen.getByTestId('total')).toHaveTextContent('$600.00');
```

❌ **Evitar:**
```typescript
// Probar detalles de implementación
expect(component.state.items).toHaveLength(1);
```

### 5. Organizar Tests por Funcionalidad

✅ **Hacer:**
```typescript
describe('Flujo de Reserva', () => {
  describe('Selección de Fechas', () => {
    it('debe validar fechas pasadas', () => {});
    it('debe validar fecha fin > fecha inicio', () => {});
  });
  
  describe('Carrito', () => {
    it('debe agregar items', () => {});
    it('debe calcular total', () => {});
  });
});
```

### 6. Nombrar Tests Descriptivamente

✅ **Hacer:**
```typescript
it('debe mostrar mensaje de error cuando el email es inválido', () => {});
```

❌ **Evitar:**
```typescript
it('test de email', () => {});
```

---

## 🔧 Debugging

### Ver qué se Renderiza

```typescript
import { screen, debug } from '@testing-library/react';

it('test', () => {
  render(<Component />);
  
  // Mostrar todo el DOM
  screen.debug();
  
  // Mostrar elemento específico
  screen.debug(screen.getByTestId('my-element'));
});
```

### Ver Queries Disponibles

```typescript
it('test', () => {
  const { container } = render(<Component />);
  
  // Mostrar todas las queries disponibles
  screen.logTestingPlaygroundURL();
});
```

### Usar UI de Vitest

```bash
npm run test:ui
```

Abre el navegador y podrás:
- Ver tests en tiempo real
- Debugging con breakpoints
- Ver coverage visual
- Re-ejecutar tests selectivamente

---

## 📊 Cobertura

### Generar Reporte

```bash
npm run test:coverage
```

### Ver Reporte HTML

```bash
# Se genera en coverage/index.html
# Abrir en navegador
```

### Objetivos de Cobertura

| Métrica | Objetivo | Descripción |
|---------|----------|-------------|
| **Statements** | >80% | Líneas de código ejecutadas |
| **Branches** | >75% | Condiciones if/else cubiertas |
| **Functions** | >80% | Funciones ejecutadas |
| **Lines** | >80% | Líneas físicas cubiertas |

---

## 🎯 Checklist de Pruebas de Integración

### Para cada Contexto
- [ ] Carga de datos inicial
- [ ] Actualización de estado
- [ ] Manejo de errores
- [ ] Cleanup al desmontar

### Para cada Flujo de Usuario
- [ ] Happy path (todo funciona)
- [ ] Validaciones
- [ ] Manejo de errores
- [ ] Estados de carga
- [ ] Navegación entre pasos

### Para cada Página
- [ ] Carga inicial de datos
- [ ] Filtrado y búsqueda
- [ ] Paginación (si aplica)
- [ ] Interacción con UI
- [ ] Estados vacíos/error

---

## 📚 Recursos

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Integration Testing Guide](https://kentcdodds.com/blog/write-tests)

---

## 🎉 Resumen

Has configurado exitosamente las pruebas de integración con:

✅ Mocks de Supabase  
✅ Pruebas de contextos (Auth, Cart)  
✅ Pruebas de flujos de usuario  
✅ Pruebas de páginas completas  
✅ Scripts de npm organizados  
✅ Documentación completa  

**Siguiente paso:** Ejecuta `npm run test:integration` y comienza a agregar más pruebas! 🚀

---

*Última actualización: Noviembre 2025*


