# 🧪 Guía Completa de Testing - TuristApp

Esta guía te ayudará a ejecutar y entender las pruebas unitarias, de rendimiento y de seguridad implementadas en el proyecto.

---

## 📋 Tabla de Contenidos

1. [Instalación de Dependencias](#instalación-de-dependencias)
2. [Pruebas Unitarias con Vitest](#pruebas-unitarias-con-vitest)
3. [Pruebas de Rendimiento con K6](#pruebas-de-rendimiento-con-k6)
4. [Pruebas de Seguridad con Gitleaks](#pruebas-de-seguridad-con-gitleaks)
5. [Integración Continua](#integración-continua)
6. [Mejores Prácticas](#mejores-prácticas)

---

## 📦 Instalación de Dependencias

### 1. Instalar dependencias del proyecto

```bash
npm install
```

### 2. Instalar K6

**Windows (con Chocolatey):**
```bash
choco install k6
```

**Windows (con Winget):**
```bash
winget install k6 --source winget
```

**Linux:**
```bash
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

**macOS:**
```bash
brew install k6
```

### 3. Instalar Gitleaks

**Windows (con Chocolatey):**
```bash
choco install gitleaks
```

**Windows (con Scoop):**
```bash
scoop install gitleaks
```

**Linux:**
```bash
# Descargar el binario
wget https://github.com/gitleaks/gitleaks/releases/latest/download/gitleaks_linux_x64.tar.gz
tar -xzf gitleaks_linux_x64.tar.gz
sudo mv gitleaks /usr/local/bin/
```

**macOS:**
```bash
brew install gitleaks
```

**Verificar instalación:**
```bash
k6 version
gitleaks version
```

---

## 🧪 Pruebas Unitarias con Vitest

### ¿Qué son las pruebas unitarias?

Las pruebas unitarias verifican que cada componente y función del código funcione correctamente de forma aislada.

### Estructura de las pruebas

```
tests/
├── setup.ts                      # Configuración global de tests
├── unit/                         # Pruebas de funciones puras
│   ├── validations.test.ts      # Tests de validaciones
│   └── utils.test.ts            # Tests de utilidades
└── components/                   # Pruebas de componentes React
	├── StarRating.test.tsx      # Tests del componente StarRating
	└── Button.test.tsx          # Tests del componente Button
```

### Comandos disponibles

```bash
# Ejecutar todas las pruebas (modo watch)
npm test

# Ejecutar pruebas una sola vez
npm run test:run

# Ejecutar pruebas con interfaz gráfica
npm run test:ui

# Ejecutar pruebas con cobertura de código
npm run test:coverage

# Ejecutar pruebas en modo watch (desarrollo)
npm run test:watch
```

### Ejemplo de salida exitosa

```
✓ tests/unit/validations.test.ts (65)
✓ tests/unit/utils.test.ts (6)
✓ tests/components/StarRating.test.tsx (10)
✓ tests/components/Button.test.tsx (15)

Test Files  4 passed (4)
Tests  96 passed (96)
Duration  2.45s
```

### Cobertura de código

Después de ejecutar `npm run test:coverage`, verás un reporte como este:

```
File                    | % Stmts | % Branch | % Funcs | % Lines
------------------------|---------|----------|---------|--------
All files              |   85.12 |    78.45 |   90.32 |   84.67
 lib/validations.ts    |   100   |    100   |   100   |   100
 lib/utils.ts          |   100   |    100   |   100   |   100
 components/StarRating |   92.45 |    87.32 |   95.12 |   91.89
```

Los resultados también se generan en formato HTML en `coverage/index.html`.

### Crear nuevas pruebas

Para crear una nueva prueba, crea un archivo `*.test.ts` o `*.test.tsx`:

```typescript
import { describe, it, expect } from 'vitest';
import { miFuncion } from '@/lib/mi-modulo';

describe('Mi Módulo', () => {
	it('debe hacer algo específico', () => {
		const resultado = miFuncion('entrada');
		expect(resultado).toBe('salida esperada');
	});
});
```

---

## ⚡ Pruebas de Rendimiento con K6

### ¿Qué son las pruebas de rendimiento?

Las pruebas de rendimiento verifican que la aplicación pueda manejar la carga esperada y responder en tiempos aceptables.

### Tipos de pruebas implementadas

#### 1. **Load Test (Prueba de Carga)**
Simula tráfico normal para verificar que el sistema maneje la carga esperada.

```bash
npm run k6
# o
k6 run tests/performance/load-test.js
```

**Escenario:**
- 0 → 10 usuarios en 30s
- Mantener 10 usuarios por 1 minuto
- 10 → 30 usuarios en 30s
- Mantener 30 usuarios por 2 minutos
- 30 → 0 usuarios en 30s

**Umbrales:**
- 95% de peticiones < 2 segundos
- Tasa de error < 10%

#### 2. **Stress Test (Prueba de Estrés)**
Incrementa la carga progresivamente para encontrar el límite del sistema.

```bash
npm run k6:stress
# o
k6 run tests/performance/stress-test.js
```

**Escenario:**
- Incremento gradual: 20 → 50 → 100 → 150 usuarios
- Encuentra el punto de quiebre del sistema
- Observa comportamiento bajo estrés extremo

**Umbrales:**
- 95% de peticiones < 3 segundos (más permisivo)
- Tasa de error < 20%

#### 3. **Spike Test (Prueba de Picos)**
Simula picos repentinos de tráfico.

```bash
npm run k6:spike
# o
k6 run tests/performance/spike-test.js
```

**Escenario:**
- Tráfico normal: 10 usuarios
- Pico repentino a 200 usuarios en 10 segundos
- Mantener pico por 1 minuto
- Recuperación a tráfico normal

**Umbrales:**
- 95% de peticiones < 5 segundos
- Tasa de error < 30%

### Configurar URL base

Por defecto, las pruebas se ejecutan contra `http://localhost:8080`. Para cambiar esto:

```bash
# Windows (PowerShell)
$env:BASE_URL="https://mi-app.com"; npm run k6

# Linux/macOS
BASE_URL=https://mi-app.com npm run k6
```

### Interpretar resultados

Los resultados se guardan en `tests/performance/results/` en formato JSON.

**Ejemplo de resultado:**
```
✓ Home page loaded
✓ Response time < 2s
✓ Destinations page loaded

checks.........................: 95.23% ✓ 1524 ✗ 76
data_received..................: 2.1 MB 35 kB/s
data_sent......................: 184 kB 3.1 kB/s
http_req_duration..............: avg=234ms min=45ms med=187ms max=1.2s p(95)=456ms p(99)=890ms
http_req_failed................: 4.76%  ✓ 76   ✗ 1524
http_reqs......................: 1600   26.66/s
```

**Métricas clave:**
- `http_req_duration`: Tiempo de respuesta de las peticiones
- `http_req_failed`: Porcentaje de peticiones fallidas
- `p(95)`: 95% de las peticiones están por debajo de este tiempo
- `checks`: Porcentaje de validaciones exitosas

### Buenas prácticas

1. **Ejecutar antes con servidor local** para validar el script
2. **Ejecutar en horarios de bajo tráfico** en producción
3. **Incrementar carga gradualmente** para evitar sobrecarga
4. **Monitorear recursos del servidor** durante las pruebas
5. **Documentar resultados** para comparar mejoras

---

## 🔒 Pruebas de Seguridad con Gitleaks

### ¿Qué es Gitleaks?

Gitleaks escanea el código en busca de secretos, credenciales, API keys y otra información sensible que no debería estar expuesta.

### Comandos disponibles

```bash
# Escanear todo el repositorio
npm run security:scan
# o
gitleaks detect --source . --verbose

# Proteger antes de hacer commit (escanea staged files)
npm run security:protect
# o
gitleaks protect --verbose --staged
```

### Configuración

La configuración se encuentra en `.gitleaks.toml`. Detecta:

- Claves de Supabase
- API Keys genéricas
- Tokens de AWS
- Tokens de GitHub
- Tokens de Slack
- API Keys de Google, Stripe, Mailgun, PayPal
- Claves privadas
- JWT Tokens
- Contraseñas en URLs
- Headers de autenticación

### Ejemplo de salida limpia

```
○
│╲
│ ○
○ ░
░    gitleaks

Finding:     VITE_SUPABASE_ANON_KEY=eyJ...
Secret:      eyJ...
RuleID:      supabase-anon-key
File:        .env.example
Line:        2

8:25PM INF 1 commits scanned.
8:25PM INF scan completed in 142ms
8:25PM WRN leaks found: 1
```

### Excepciones y whitelist

Si necesitas ignorar un falso positivo, puedes:

1. **Agregar a allowlist en `.gitleaks.toml`:**

```toml
[[allowlist.regexes]]
description = "Ignorar mi caso específico"
regex = '''mi-patron-especifico'''
paths = ['''mi-archivo.ts''']
```

2. **Comentar en el código (no recomendado):**

```typescript
// gitleaks:allow
const apiKey = "mi-api-key-de-prueba";
```

### Integrar con Git Hooks

Para ejecutar automáticamente antes de cada commit:

```bash
# Instalar husky (si no está instalado)
npm install --save-dev husky

# Inicializar husky
npx husky init

# Crear hook pre-commit
echo "npm run security:protect" > .husky/pre-commit
```

Ahora Gitleaks se ejecutará automáticamente antes de cada commit.

### Buenas prácticas

1. **Nunca commitear archivos `.env`** reales
2. **Usar `.env.example`** con valores de placeholder
3. **Rotar credenciales** si fueron expuestas
4. **Ejecutar escaneo regularmente** en CI/CD
5. **Educar al equipo** sobre seguridad de credenciales

---

## 🔄 Integración Continua

### GitHub Actions

Crea `.github/workflows/tests.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
	test:
		runs-on: ubuntu-latest
		steps:
			- uses: actions/checkout@v3
			- uses: actions/setup-node@v3
				with:
					node-version: '18'
			- run: npm ci
			- run: npm run test:run
			- run: npm run test:coverage
			
	security:
		runs-on: ubuntu-latest
		steps:
			- uses: actions/checkout@v3
				with:
					fetch-depth: 0
			- uses: gitleaks/gitleaks-action@v2
				env:
					GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

---

## ✅ Mejores Prácticas

### Pruebas Unitarias

1. **Escribir pruebas antes o durante el desarrollo** (TDD)
2. **Mantener pruebas simples y enfocadas** (una cosa por test)
3. **Usar nombres descriptivos** para los tests
4. **Mantener alta cobertura** (objetivo: >80%)
5. **No probar implementación, probar comportamiento**

### Pruebas de Rendimiento

1. **Ejecutar en entorno similar a producción**
2. **Establecer umbrales realistas**
3. **Monitorear recursos del servidor**
4. **Documentar y comparar resultados**
5. **Ejecutar regularmente** para detectar regresiones

### Pruebas de Seguridad

1. **Ejecutar en cada commit**
2. **Integrar con CI/CD**
3. **Nunca ignorar warnings** sin investigar
4. **Educar al equipo** sobre seguridad
5. **Mantener configuración actualizada**

---

## 🚀 Workflow Recomendado

### Durante Desarrollo

```bash
# 1. Ejecutar tests en modo watch mientras desarrollas
npm run test:watch

# 2. Antes de hacer commit
npm run test:run
npm run security:protect
```

### Antes de Deploy

```bash
# 1. Ejecutar todas las pruebas
npm run test:all

# 2. Ejecutar escaneo de seguridad
npm run security:scan

# 3. Ejecutar pruebas de carga en staging
BASE_URL=https://staging.mi-app.com npm run k6
```

### En Producción

```bash
# Monitorear rendimiento regularmente
BASE_URL=https://mi-app.com npm run k6
```

---

## 📊 Métricas y Objetivos

### Cobertura de Código

- **Objetivo mínimo:** 80%
- **Objetivo ideal:** 90%+

### Rendimiento

- **Tiempo de respuesta promedio:** < 500ms
- **p(95):** < 2s
- **p(99):** < 3s
- **Tasa de error:** < 1%

### Seguridad

- **Secretos expuestos:** 0
- **Vulnerabilidades críticas:** 0
- **Vulnerabilidades altas:** 0

---

## 🐛 Solución de Problemas

### Vitest no encuentra módulos

```bash
# Limpiar caché
rm -rf node_modules/.vite
npm run test
```

### K6 no se conecta al servidor

1. Verificar que el servidor esté corriendo: `npm run dev`
2. Verificar la URL: `BASE_URL=http://localhost:8080 npm run k6`
3. Verificar firewall/antivirus

### Gitleaks reporta muchos falsos positivos

1. Revisar la configuración en `.gitleaks.toml`
2. Agregar excepciones específicas
3. Verificar que los archivos de ejemplo usen placeholders

---

## 📚 Recursos Adicionales

- [Documentación de Vitest](https://vitest.dev/)
- [Documentación de K6](https://k6.io/docs/)
- [Documentación de Gitleaks](https://github.com/gitleaks/gitleaks)
- [Testing Library](https://testing-library.com/)

---

¡Listo para comenzar a probar! 🎉


