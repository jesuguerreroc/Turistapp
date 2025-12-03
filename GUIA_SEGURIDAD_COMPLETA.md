# 🔒 Guía Completa de Seguridad - TuristApp

Esta guía cubre todas las pruebas de seguridad disponibles para tu proyecto.

---

## 📋 Tipos de Pruebas de Seguridad

### 1. 🔍 Detección de Secretos (Gitleaks)
### 2. 📦 Auditoría de Dependencias (npm audit)
### 3. 🐛 Análisis de Vulnerabilidades
### 4. 🔐 Headers de Seguridad
### 5. 🌐 Pruebas de Penetración Básicas

---

## 🔍 1. Detección de Secretos (Gitleaks)

### ¿Qué detecta?
- API Keys expuestas
- Tokens de autenticación
- Contraseñas en código
- Claves privadas
- Credenciales de bases de datos

### Comandos disponibles

```bash
# Escaneo completo (incluye archivos locales)
npm run security:scan

# Solo archivos staged (antes de commit)
npm run security:protect

# Solo archivos en Git
npm run security:scan:git

# Configuración simple (respaldo)
npm run security:simple
```

### Interpretación de resultados

✅ **0 leaks found** = Perfecto, no hay credenciales expuestas  
⚠️ **X leaks found en .env** = OK si .env está en .gitignore  
❌ **Leaks en archivos .js/.ts/.md** = PROBLEMA, corregir inmediatamente

---

## 📦 2. Auditoría de Dependencias (npm audit)

### ¿Qué detecta?
- Vulnerabilidades conocidas en paquetes npm
- Dependencias desactualizadas con problemas de seguridad
- CVEs (Common Vulnerabilities and Exposures)

### Comandos disponibles

```bash
# Auditoría básica (muestra vulnerabilidades moderadas o superiores)
npm run security:audit

# Intentar corregir automáticamente
npm run security:audit:fix

# Reporte completo en JSON
npm run security:audit:full

# Ver dependencias desactualizadas
npm run security:dependencies

# Ejecutar todas las pruebas de seguridad
npm run security:all
```

### Niveles de severidad

| Nivel | Descripción | Acción |
|-------|-------------|--------|
| **Critical** 🔴 | Vulnerabilidad crítica | Corregir INMEDIATAMENTE |
| **High** 🟠 | Vulnerabilidad alta | Corregir pronto |
| **Moderate** 🟡 | Vulnerabilidad moderada | Evaluar y corregir |
| **Low** 🟢 | Vulnerabilidad baja | Monitorear |

### Ejemplo de resultado

```bash
$ npm run security:audit

found 0 vulnerabilities
```

✅ **Perfecto** - No hay vulnerabilidades conocidas

```bash
$ npm run security:audit

found 3 vulnerabilities (2 moderate, 1 high)

High            Prototype Pollution
Package         lodash
Dependency of   some-package
Path            node_modules/lodash
More info       https://npmjs.com/advisories/1234
```

⚠️ **Acción requerida** - Actualizar o reemplazar paquete

### Cómo corregir vulnerabilidades

```bash
# Opción 1: Corrección automática
npm audit fix

# Opción 2: Corrección forzada (puede romper compatibilidad)
npm audit fix --force

# Opción 3: Manual - actualizar paquete específico
npm update lodash

# Opción 4: Buscar alternativas
npm uninstall lodash
npm install lodash-es
```

---

## 🐛 3. Análisis de Código Estático (ESLint)

### ¿Qué detecta?
- Patrones de código inseguros
- XSS potenciales
- Inyección de código
- Eval() peligrosos

### Comando

```bash
npm run lint
```

### Reglas de seguridad recomendadas

Puedes agregar estas reglas a `eslint.config.js`:

```javascript
export default [
	{
		rules: {
			'no-eval': 'error',
			'no-implied-eval': 'error',
			'no-new-func': 'error',
			'no-script-url': 'error',
		}
	}
];
```

---

## 🔐 4. Headers de Seguridad HTTP

### ¿Qué son?
Headers HTTP que protegen contra ataques comunes.

### Headers recomendados

```javascript
// vite.config.ts o en tu servidor de producción
export default defineConfig({
	server: {
		headers: {
			'X-Content-Type-Options': 'nosniff',
			'X-Frame-Options': 'DENY',
			'X-XSS-Protection': '1; mode=block',
			'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
			'Content-Security-Policy': "default-src 'self'",
		}
	}
});
```

### Verificar headers

Una vez desplegado, verifica con:

```bash
curl -I https://tu-app.com
```

O usa herramientas online:
- [Security Headers](https://securityheaders.com/)
- [Mozilla Observatory](https://observatory.mozilla.org/)

---

## 🌐 5. Pruebas de Penetración Básicas

### Manual Testing Checklist

#### Autenticación
- [ ] Probar login con credenciales incorrectas
- [ ] Intentar acceder a rutas protegidas sin autenticación
- [ ] Verificar que los tokens expiren
- [ ] Probar SQL injection en formularios: `' OR '1'='1`
- [ ] Intentar XSS: `<script>alert('XSS')</script>`

#### Autorización
- [ ] Usuario normal no puede acceder a `/admin`
- [ ] No se pueden modificar datos de otros usuarios
- [ ] Las APIs verifican permisos

#### Validaciones
- [ ] Campos numéricos no aceptan texto
- [ ] Emails se validan correctamente
- [ ] No se pueden enviar valores negativos donde no corresponda
- [ ] Límites de longitud se respetan

---

## 📊 6. Herramientas Adicionales (Opcionales)

### Snyk (Análisis de vulnerabilidades avanzado)

```bash
# Instalar
npm install -g snyk

# Autenticar
snyk auth

# Escanear proyecto
snyk test

# Monitorear continuamente
snyk monitor
```

### OWASP ZAP (Pruebas de penetración)

1. Descargar de: https://www.zaproxy.org/download/
2. Ejecutar tu app: `npm run dev`
3. Configurar ZAP para escanear `http://localhost:8080`
4. Ejecutar "Automated Scan"

### SonarQube (Análisis de calidad y seguridad)

```bash
# Usar SonarCloud (gratuito para proyectos open source)
# https://sonarcloud.io/
```

---

## 🔄 Workflow de Seguridad Recomendado

### Durante Desarrollo

```bash
# Al empezar el día
npm run security:dependencies

# Antes de cada commit
npm run security:protect
npm run lint
```

### Semanalmente

```bash
# Auditoría completa
npm run security:all
```

### Antes de Deploy

```bash
# Todas las verificaciones
npm run security:audit
npm run security:scan:git
npm run lint
npm run test:run
```

---

## 📝 Checklist de Seguridad Completa

### Código
- [ ] No hay API keys en el código
- [ ] `.env` está en `.gitignore`
- [ ] Sin `eval()` o `new Function()`
- [ ] Inputs sanitizados

### Dependencias
- [ ] `npm audit` sin vulnerabilidades críticas/altas
- [ ] Dependencias actualizadas
- [ ] Solo dependencias necesarias instaladas

### Autenticación
- [ ] Contraseñas hasheadas (bcrypt, argon2)
- [ ] Tokens con expiración
- [ ] Refresh tokens implementados
- [ ] 2FA disponible (opcional)

### Autorización
- [ ] RBAC (Role-Based Access Control) implementado
- [ ] Rutas protegidas
- [ ] APIs verifican permisos

### Base de Datos
- [ ] Prepared statements (Supabase lo hace automáticamente)
- [ ] RLS (Row Level Security) habilitado
- [ ] Backups configurados

### Frontend
- [ ] XSS protegido (React lo hace por defecto)
- [ ] CSRF tokens en forms
- [ ] Content Security Policy
- [ ] Validación client-side Y server-side

### Deploy
- [ ] HTTPS habilitado
- [ ] Headers de seguridad configurados
- [ ] Logs de seguridad activados
- [ ] Rate limiting implementado

---

## 🚨 Respuesta a Incidentes

### Si detectas una vulnerabilidad

1. **Evaluar severidad**
	- Crítica: Acción inmediata
	- Alta: Corregir en 24-48h
	- Media: Corregir en próximo sprint
	- Baja: Agregar a backlog

2. **Contener el problema**
	- Deshabilitar funcionalidad afectada
	- Revocar credenciales comprometidas
	- Notificar al equipo

3. **Corregir**
	- Actualizar dependencia
	- Parchear código
	- Probar corrección

4. **Verificar**
	- Re-escanear con herramientas
	- Pruebas manuales
	- Code review

5. **Documentar**
	- Qué pasó
	- Cómo se detectó
	- Cómo se corrigió
	- Cómo prevenir en el futuro

---

## 📚 Recursos Adicionales

### Guías
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet](https://cheatsheetseries.owasp.org/)
- [React Security Best Practices](https://snyk.io/blog/10-react-security-best-practices/)

### Herramientas
- [Gitleaks](https://github.com/gitleaks/gitleaks)
- [Snyk](https://snyk.io/)
- [npm audit](https://docs.npmjs.com/cli/v8/commands/npm-audit)
- [OWASP ZAP](https://www.zaproxy.org/)
- [SonarCloud](https://sonarcloud.io/)

### Newsletters
- [OWASP Newsletter](https://owasp.org/www-community/Newsletter)
- [Snyk Security Blog](https://snyk.io/blog/)
- [GitHub Security Lab](https://securitylab.github.com/)

---

## 🎯 Resumen de Comandos

```bash
# Detección de secretos
npm run security:scan          # Escaneo completo
npm run security:protect       # Solo staged files

# Auditoría de dependencias
npm run security:audit         # Verificar vulnerabilidades
npm run security:audit:fix     # Corregir automáticamente
npm run security:dependencies  # Ver desactualizadas

# Todo junto
npm run security:all           # Todas las pruebas de seguridad

# Otras
npm run lint                   # Análisis de código
npm test                       # Tests unitarios
```

---

## ✅ Estado Actual de Seguridad - TuristApp

### Implementado ✅
- ✅ Gitleaks (detección de secretos)
- ✅ npm audit (auditoría de dependencias)
- ✅ ESLint (análisis de código)
- ✅ .gitignore configurado
- ✅ Vitest (tests unitarios)
- ✅ Validaciones implementadas

### Recomendado para Producción
- ⚠️ Headers de seguridad HTTP
- ⚠️ Rate limiting
- ⚠️ Logging de seguridad
- ⚠️ Monitoreo continuo (Snyk/Dependabot)
- ⚠️ HTTPS forzado
- ⚠️ Content Security Policy

---

**🔒 Mantén tu aplicación segura ejecutando estas pruebas regularmente.**

*Última actualización: Noviembre 2025*


