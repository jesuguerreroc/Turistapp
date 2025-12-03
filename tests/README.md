# 🧪 Tests - TuristApp

Estructura de pruebas del proyecto.

## 📁 Estructura

```
tests/
├── setup.ts                    # Configuración global de Vitest
├── __mocks__/                  # Mocks para pruebas
│   └── supabase.ts            # Mocks de Supabase
├── unit/                       # Pruebas unitarias de funciones
│   ├── validations.test.ts    # Tests de validaciones
│   └── utils.test.ts          # Tests de utilidades
├── components/                 # Pruebas de componentes React
│   ├── StarRating.test.tsx
│   └── Button.test.tsx
├── integration/                # Pruebas de integración
│   ├── AuthContext.test.tsx   # Tests de contexto Auth
│   ├── CartContext.test.tsx   # Tests de contexto Cart
│   ├── user-flows/            # Flujos completos de usuario
│   │   └── booking-flow.test.tsx
│   └── pages/                 # Tests de páginas completas
│       └── Destinations.integration.test.tsx
└── performance/                # Pruebas de rendimiento con K6
	├── load-test.js           # Prueba de carga normal
	├── stress-test.js         # Prueba de estrés
	├── spike-test.js          # Prueba de picos de tráfico
	└── results/               # Resultados de K6 (JSON)
```

## 🚀 Comandos Rápidos

### Pruebas Unitarias (Vitest)
```bash
npm test              # Modo watch
npm run test:run      # Una sola ejecución
npm run test:ui       # Interfaz gráfica
npm run test:coverage # Con cobertura de código
npm run test:unit     # Solo unitarias
```

### Pruebas de Integración (Vitest)
```bash
npm run test:integration  # Solo integración
npm run test:components   # Solo componentes
```

### Pruebas de Rendimiento (K6)
```bash
npm run k6            # Prueba de carga
npm run k6:stress     # Prueba de estrés
npm run k6:spike      # Prueba de picos
```

### Pruebas de Seguridad (Gitleaks)
```bash
npm run security:scan     # Escanear todo el repo
npm run security:protect  # Escanear staged files
```

## 📖 Documentación Completa

Ver [GUIA_TESTING.md](../GUIA_TESTING.md) para instrucciones detalladas.

## 🎯 Objetivos de Calidad

- ✅ Cobertura de código: >80%
- ✅ Tiempo de respuesta p(95): <2s
- ✅ Tasa de error: <1%
- ✅ Secretos expuestos: 0

## 📝 Crear Nuevas Pruebas

### Prueba Unitaria
Crea un archivo `*.test.ts` o `*.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';

describe('Mi Funcionalidad', () => {
	it('debe funcionar correctamente', () => {
		expect(true).toBe(true);
	});
});
```

### Ejecutar Tests Específicos
```bash
# Por archivo
npm test -- validations.test.ts

# Por patrón
npm test -- --grep "email"
```

## 🔧 Mantenimiento

### Actualizar Snapshots
```bash
npm test -- -u
```

### Ver Cobertura
```bash
npm run test:coverage
# Abre coverage/index.html en el navegador
```

### Limpiar Caché
```bash
rm -rf node_modules/.vite
npm test
```

---

Para más información, consulta la [Guía Completa de Testing](../GUIA_TESTING.md).

