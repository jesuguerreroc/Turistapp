# 📂 Estructura de Testing - TuristApp

Esta es la estructura completa del sistema de pruebas implementado.

## 🗂️ Árbol de Directorios

```
turistapp/
├── .github/
│   └── workflows/
│       └── tests.yml.example          # Workflow de CI/CD (GitHub Actions)
│
├── .gitleaks.toml                     # Configuración de Gitleaks
├── .gitignore                         # Archivos ignorados (incluye resultados)
│
├── scripts/
│   ├── setup-tests.sh                 # Script de instalación (Linux/macOS)
│   └── setup-tests.ps1                # Script de instalación (Windows)
│
├── tests/
│   ├── setup.ts                       # Configuración global de Vitest
│   │
│   ├── unit/                          # Pruebas unitarias de lógica
│   │   ├── validations.test.ts       # 65 tests de validaciones
│   │   └── utils.test.ts             # 6 tests de utilidades
│   │
│   ├── components/                    # Pruebas de componentes React
│   │   ├── StarRating.test.tsx       # 10 tests del componente
│   │   └── Button.test.tsx           # 15 tests del componente
│   │
│   ├── performance/                   # Pruebas de rendimiento con K6
│   │   ├── load-test.js              # Prueba de carga normal
│   │   ├── stress-test.js            # Prueba de estrés
│   │   ├── spike-test.js             # Prueba de picos
│   │   └── results/                  # Resultados JSON (gitignored)
│   │       └── .gitkeep
│   │
│   ├── README.md                      # Documentación rápida de tests
│   └── ESTRUCTURA.md                  # Este archivo
│
├── package.json                       # Scripts de testing agregados
├── vite.config.ts                     # Configuración de Vitest
│
├── GUIA_TESTING.md                    # Guía completa de testing
└── INICIO_RAPIDO_TESTS.md             # Inicio rápido
```

## 📊 Resumen de Tests

### Pruebas Unitarias (Vitest)
- **Total de archivos:** 4
- **Total de tests:** 96
- **Cobertura objetivo:** >80%

| Archivo | Tests | Descripción |
|---------|-------|-------------|
| `validations.test.ts` | 65 | Validaciones de formularios |
| `utils.test.ts` | 6 | Funciones de utilidad |
| `StarRating.test.tsx` | 10 | Componente de calificación |
| `Button.test.tsx` | 15 | Componente de botón |

### Pruebas de Rendimiento (K6)
- **Total de scripts:** 3

| Script | Tipo | Usuarios | Duración | Objetivo |
|--------|------|----------|----------|----------|
| `load-test.js` | Carga | 10-30 | 4.5 min | Tráfico normal |
| `stress-test.js` | Estrés | 20-150 | 13 min | Encontrar límites |
| `spike-test.js` | Picos | 10-200 | 4 min | Recuperación |

### Pruebas de Seguridad (Gitleaks)
- **Total de reglas:** 14
- **Tipos detectados:**
	- Claves de Supabase
	- API Keys genéricas
	- Tokens de AWS, GitHub, Slack, Google, Stripe
	- Claves privadas
	- JWT Tokens
	- Contraseñas en URLs

## 🎯 Flujo de Trabajo

```mermaid
graph TD
	A[Desarrollo] --> B[Escribir Código]
	B --> C[Ejecutar Tests: npm test]
	C --> D{Tests Pasan?}
	D -->|No| B
	D -->|Sí| E[Revisar Cobertura]
	E --> F[Escanear Seguridad]
	F --> G{Secretos Encontrados?}
	G -->|Sí| H[Eliminar Secretos]
	H --> F
	G -->|No| I[Commit]
	I --> J[CI/CD: GitHub Actions]
	J --> K[Tests Automáticos]
	K --> L[Build]
	L --> M{Todo OK?}
	M -->|No| N[Fix Issues]
	N --> B
	M -->|Sí| O[Deploy]
	O --> P[Pruebas de Rendimiento]
	P --> Q[Monitoreo]
```

## 📝 Scripts NPM Disponibles

### Pruebas Unitarias
```json
{
	"test": "vitest",
	"test:ui": "vitest --ui",
	"test:run": "vitest run",
	"test:coverage": "vitest run --coverage",
	"test:watch": "vitest --watch",
	"test:all": "npm run test:run && npm run test:coverage"
}
```

### Pruebas de Rendimiento
```json
{
	"k6": "k6 run tests/performance/load-test.js",
	"k6:stress": "k6 run tests/performance/stress-test.js",
	"k6:spike": "k6 run tests/performance/spike-test.js"
}
```

### Pruebas de Seguridad
```json
{
	"security:scan": "gitleaks detect --source . --verbose",
	"security:protect": "gitleaks protect --verbose --staged"
}
```

## 🔧 Configuración

### Vitest (`vite.config.ts`)
```typescript
test: {
	globals: true,
	environment: "jsdom",
	setupFiles: "./tests/setup.ts",
	coverage: {
		provider: "v8",
		reporter: ["text", "json", "html", "lcov"],
	},
}
```

### K6 (Umbrales)
```javascript
thresholds: {
	http_req_duration: ['p(95)<2000'],
	http_req_failed: ['rate<0.1'],
	errors: ['rate<0.1'],
}
```

### Gitleaks (`.gitleaks.toml`)
- 14 reglas de detección
- Whitelist para archivos de ejemplo
- Ignora `node_modules/`, `dist/`, `build/`

## 📈 Métricas y Objetivos

### Calidad de Código
- ✅ Cobertura de código: **>80%**
- ✅ Tests pasando: **100%**
- ✅ Sin linter errors

### Rendimiento
- ✅ Tiempo de respuesta promedio: **<500ms**
- ✅ p(95): **<2s**
- ✅ p(99): **<3s**
- ✅ Tasa de error: **<1%**

### Seguridad
- ✅ Secretos expuestos: **0**
- ✅ Vulnerabilidades críticas: **0**
- ✅ Dependencias actualizadas

## 🚀 Comandos Rápidos

```bash
# Desarrollo
npm test                    # Tests en watch mode
npm run test:ui            # UI interactiva

# Pre-commit
npm run test:run           # Tests rápidos
npm run security:protect   # Escanear staged files

# Pre-deploy
npm run test:all           # Tests + cobertura
npm run security:scan      # Escaneo completo
npm run k6                 # Pruebas de carga

# CI/CD
npm run test:coverage      # Con reporte LCOV
npm run k6:stress         # Pruebas de estrés
```

## 📚 Documentación Relacionada

- [GUIA_TESTING.md](../GUIA_TESTING.md) - Guía completa de testing
- [INICIO_RAPIDO_TESTS.md](../INICIO_RAPIDO_TESTS.md) - Inicio rápido
- [README.md](./README.md) - Documentación de tests

## 🎓 Recursos Externos

- [Vitest Documentation](https://vitest.dev/)
- [K6 Documentation](https://k6.io/docs/)
- [Gitleaks Documentation](https://github.com/gitleaks/gitleaks)
- [Testing Library](https://testing-library.com/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

*Última actualización: Noviembre 2025*


