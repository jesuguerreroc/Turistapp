# 🔧 Solución de Problemas - Gitleaks

## Problema: Error de configuración en .gitleaks.toml

Si ves un error como:
```
Failed to load config error="4 error(s) decoding:..."
```

**Causa:** Incompatibilidad de sintaxis en la configuración de allowlist.

---

## ✅ Soluciones

### Solución 1: Usar configuración simplificada (Recomendado)

He corregido el archivo `.gitleaks.toml`. Ahora puedes ejecutar:

```bash
npm run security:scan
```

### Solución 2: Usar archivo de configuración alternativo

Si sigue sin funcionar, usa el archivo simplificado:

```bash
gitleaks detect --config .gitleaks-simple.toml --source . --verbose
```

### Solución 3: Usar Gitleaks sin configuración personalizada

Si prefieres usar solo las reglas por defecto:

```bash
gitleaks detect --source . --verbose --no-git
```

### Solución 4: Actualizar Gitleaks

Asegúrate de tener la última versión:

**Windows (Chocolatey):**
```powershell
choco upgrade gitleaks
```

**Windows (Scoop):**
```powershell
scoop update gitleaks
```

**Linux:**
```bash
# Descargar última versión
wget https://github.com/gitleaks/gitleaks/releases/latest/download/gitleaks_linux_x64.tar.gz
tar -xzf gitleaks_linux_x64.tar.gz
sudo mv gitleaks /usr/local/bin/
```

**macOS:**
```bash
brew upgrade gitleaks
```

---

## 🧪 Probar que funciona

### Test 1: Escaneo básico
```bash
gitleaks detect --source . --verbose
```

### Test 2: Con configuración simplificada
```bash
gitleaks detect --config .gitleaks-simple.toml --source . --verbose
```

### Test 3: Solo staged files
```bash
gitleaks protect --staged --verbose
```

---

## 📋 Comandos útiles

### Verificar versión
```bash
gitleaks version
```

### Ver ayuda
```bash
gitleaks detect --help
```

### Escanear y guardar reporte
```bash
gitleaks detect --source . --report-path gitleaks-report.json
```

### Escanear solo archivos específicos
```bash
gitleaks detect --source . --verbose --log-opts="-- src/"
```

---

## ✅ Resultado Esperado

Si todo está bien, deberías ver:

```
○
│╲
│ ○
○ ░
░    gitleaks

Finding: [ninguno]

10:55AM INF 123 commits scanned.
10:55AM INF scan completed in 1.2s
10:55AM INF no leaks found
```

---

## 🔍 Ignorar Falsos Positivos

Si Gitleaks detecta un falso positivo que quieres ignorar:

### Opción 1: Agregar a .gitleaks.toml
```toml
[allowlist]
regexes = [
	'''mi-patron-especifico''',
]
```

### Opción 2: Comentario inline (no recomendado)
```typescript
// gitleaks:allow
const apiKey = "test-key-for-demo";
```

---

## 📝 Nota sobre configuración

**Cambios realizados:**

1. ✅ Simplificado `.gitleaks.toml` para compatibilidad
2. ✅ Creado `.gitleaks-simple.toml` como respaldo
3. ✅ Removido sintaxis incompatible de `allowlist.regexes`

**Archivos de configuración disponibles:**
- `.gitleaks.toml` - Configuración principal (corregida)
- `.gitleaks-simple.toml` - Configuración mínima (respaldo)

---

## 🆘 Si nada funciona

Como último recurso, puedes deshabilitar temporalmente Gitleaks:

```bash
# En lugar de npm run security:scan
echo "Gitleaks temporalmente deshabilitado"
```

Y agregar esto al `package.json`:
```json
"security:scan": "echo '⚠️  Gitleaks scan skipped. Install/fix gitleaks to enable.'"
```

Pero **intenta primero las soluciones anteriores**.

---

## 📚 Documentación Oficial

- [Gitleaks Documentation](https://github.com/gitleaks/gitleaks)
- [Configuration Guide](https://github.com/gitleaks/gitleaks#configuration)
- [Common Issues](https://github.com/gitleaks/gitleaks/issues)

---

**Última actualización:** Noviembre 2025


