# 🚀 Inicio Rápido - Testing en TuristApp

## ⚡ Instalación Rápida

### Opción 1: Script Automático (Recomendado)

**Windows (PowerShell):**
```powershell
.\scripts\setup-tests.ps1
```

**Linux/macOS:**
```bash
chmod +x scripts/setup-tests.sh
./scripts/setup-tests.sh
```

### Opción 2: Instalación Manual

1. **Instalar dependencias de Node:**
```bash
npm install
```

2. **Instalar K6:**
- Windows: `choco install k6` o `winget install k6`
- Linux: Ver [GUIA_TESTING.md](GUIA_TESTING.md#instalación-de-dependencias)
- macOS: `brew install k6`

3. **Instalar Gitleaks:**
- Windows: `choco install gitleaks`
- Linux/macOS: Ver [GUIA_TESTING.md](GUIA_TESTING.md#instalación-de-dependencias)

---

## 🎯 Primeros Pasos

### 1. Ejecutar Pruebas Unitarias
```bash
npm test
```

Deberías ver algo como:
```
✓ tests/unit/validations.test.ts (65)
✓ tests/unit/utils.test.ts (6)
✓ tests/components/StarRating.test.tsx (10)
✓ tests/components/Button.test.tsx (15)

Test Files  4 passed (4)
Tests  96 passed (96)
```

### 2. Ver Cobertura de Código
```bash
npm run test:coverage
```

Se generará un reporte HTML en `coverage/index.html`.

### 3. Ejecutar Pruebas de Rendimiento

**Importante:** Primero inicia el servidor:
```bash
npm run dev
```

En otra terminal:
```bash
npm run k6
```

### 4. Escanear Seguridad
```bash
npm run security:scan
```

Si no encuentra secretos, verás:
```
✓ No leaks found
```

---

## 📝 Comandos Esenciales

### Pruebas Unitarias
```bash
npm test              # Modo watch (detecta cambios)
npm run test:run      # Ejecutar una vez
npm run test:ui       # Interfaz gráfica (navegador)
npm run test:coverage # Con reporte de cobertura
```

### Pruebas de Rendimiento
```bash
npm run k6            # Carga normal
npm run k6:stress     # Prueba de estrés
npm run k6:spike      # Picos de tráfico
```

### Pruebas de Seguridad
```bash
npm run security:scan     # Escanear todo el repositorio
npm run security:protect  # Escanear solo staged files
```

---

## ✅ Checklist de Verificación

Antes de hacer commit:
- [ ] `npm test` pasa sin errores
- [ ] `npm run test:coverage` muestra >80% cobertura
- [ ] `npm run security:scan` no encuentra secretos
- [ ] `npm run lint` no tiene errores

Antes de deploy:
- [ ] `npm run test:all` pasa completamente
- [ ] `npm run k6` tiene tiempos aceptables (<2s p95)
- [ ] `npm run build` compila sin errores

---

## 🆘 Problemas Comunes

### "k6: command not found"
Instala K6 siguiendo las instrucciones en [GUIA_TESTING.md](GUIA_TESTING.md).

### "gitleaks: command not found"
Instala Gitleaks siguiendo las instrucciones en [GUIA_TESTING.md](GUIA_TESTING.md).

### Los tests fallan por módulos no encontrados
```bash
rm -rf node_modules/.vite
npm install
npm test
```

### K6 no se conecta al servidor
Asegúrate de que el servidor esté corriendo en `http://localhost:8080`:
```bash
npm run dev
```

---

## 📖 Documentación Completa

Para instrucciones detalladas, consulta:
- [GUIA_TESTING.md](GUIA_TESTING.md) - Guía completa de testing
- [tests/README.md](tests/README.md) - Documentación de la carpeta tests

---

## 🎉 ¡Todo Listo!

Ahora puedes:
1. ✅ Escribir y ejecutar pruebas unitarias
2. ⚡ Medir el rendimiento de tu aplicación
3. 🔒 Detectar secretos expuestos automáticamente

**Tip:** Ejecuta `npm test` en modo watch mientras desarrollas para ver los resultados en tiempo real.


