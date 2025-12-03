# Script de instalación de herramientas de testing para Windows PowerShell

Write-Host "🧪 Configurando herramientas de testing para TuristApp..." -ForegroundColor Cyan
Write-Host ""

# Función para verificar si un comando existe
function Test-Command {
	param($Command)
	$exists = $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
	return $exists
}

# Verificar Node.js
Write-Host "📦 Verificando Node.js..." -ForegroundColor Yellow
if (Test-Command node) {
	$nodeVersion = node -v
	Write-Host "✓ Node.js instalado: $nodeVersion" -ForegroundColor Green
} else {
	Write-Host "✗ Node.js no está instalado" -ForegroundColor Red
	Write-Host "Por favor instala Node.js desde https://nodejs.org/" -ForegroundColor Red
	exit 1
}

# Instalar dependencias de npm
Write-Host ""
Write-Host "📦 Instalando dependencias de npm..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
	Write-Host "✓ Dependencias de npm instaladas" -ForegroundColor Green
} else {
	Write-Host "✗ Error al instalar dependencias de npm" -ForegroundColor Red
	exit 1
}

# Verificar/Instalar K6
Write-Host ""
Write-Host "⚡ Verificando K6..." -ForegroundColor Yellow
if (Test-Command k6) {
	$k6Version = k6 version
	Write-Host "✓ K6 instalado: $k6Version" -ForegroundColor Green
} else {
	Write-Host "⚠ K6 no está instalado" -ForegroundColor Yellow
	
	# Verificar si Chocolatey está instalado
	if (Test-Command choco) {
		Write-Host "Instalando K6 con Chocolatey..." -ForegroundColor Yellow
		choco install k6 -y
		if ($LASTEXITCODE -eq 0) {
			Write-Host "✓ K6 instalado correctamente" -ForegroundColor Green
		} else {
			Write-Host "✗ Error al instalar K6" -ForegroundColor Red
		}
	}
	# Verificar si Winget está instalado
	elseif (Test-Command winget) {
		Write-Host "Instalando K6 con Winget..." -ForegroundColor Yellow
		winget install k6 --source winget
		if ($LASTEXITCODE -eq 0) {
			Write-Host "✓ K6 instalado correctamente" -ForegroundColor Green
		} else {
			Write-Host "✗ Error al instalar K6" -ForegroundColor Red
		}
	}
	else {
		Write-Host "⚠ Chocolatey o Winget no están instalados" -ForegroundColor Yellow
		Write-Host "Por favor instala K6 manualmente desde: https://k6.io/docs/getting-started/installation/" -ForegroundColor Yellow
		Write-Host ""
		Write-Host "O instala Chocolatey: https://chocolatey.org/install" -ForegroundColor Yellow
		Write-Host "Luego ejecuta: choco install k6" -ForegroundColor Yellow
	}
}

# Verificar/Instalar Gitleaks
Write-Host ""
Write-Host "🔒 Verificando Gitleaks..." -ForegroundColor Yellow
if (Test-Command gitleaks) {
	$gitleaksVersion = gitleaks version
	Write-Host "✓ Gitleaks instalado: $gitleaksVersion" -ForegroundColor Green
} else {
	Write-Host "⚠ Gitleaks no está instalado" -ForegroundColor Yellow
	
	# Verificar si Chocolatey está instalado
	if (Test-Command choco) {
		Write-Host "Instalando Gitleaks con Chocolatey..." -ForegroundColor Yellow
		choco install gitleaks -y
		if ($LASTEXITCODE -eq 0) {
			Write-Host "✓ Gitleaks instalado correctamente" -ForegroundColor Green
		} else {
			Write-Host "✗ Error al instalar Gitleaks" -ForegroundColor Red
		}
	}
	# Verificar si Scoop está instalado
	elseif (Test-Command scoop) {
		Write-Host "Instalando Gitleaks con Scoop..." -ForegroundColor Yellow
		scoop install gitleaks
		if ($LASTEXITCODE -eq 0) {
			Write-Host "✓ Gitleaks instalado correctamente" -ForegroundColor Green
		} else {
			Write-Host "✗ Error al instalar Gitleaks" -ForegroundColor Red
		}
	}
	else {
		Write-Host "⚠ Chocolatey o Scoop no están instalados" -ForegroundColor Yellow
		Write-Host "Por favor instala Gitleaks manualmente desde: https://github.com/gitleaks/gitleaks" -ForegroundColor Yellow
		Write-Host ""
		Write-Host "O instala Chocolatey: https://chocolatey.org/install" -ForegroundColor Yellow
		Write-Host "Luego ejecuta: choco install gitleaks" -ForegroundColor Yellow
	}
}

# Crear directorios necesarios
Write-Host ""
Write-Host "📁 Creando directorios necesarios..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "tests\performance\results" | Out-Null
Write-Host "✓ Directorios creados" -ForegroundColor Green

# Verificar archivo .env
Write-Host ""
Write-Host "🔑 Verificando configuración de entorno..." -ForegroundColor Yellow
if (Test-Path ".env") {
	Write-Host "✓ Archivo .env encontrado" -ForegroundColor Green
} else {
	Write-Host "⚠ Archivo .env no encontrado" -ForegroundColor Yellow
	if (Test-Path ".env.example") {
		Copy-Item ".env.example" ".env"
		Write-Host "✓ Archivo .env creado desde .env.example" -ForegroundColor Green
		Write-Host "⚠ Por favor edita .env con tus credenciales de Supabase" -ForegroundColor Yellow
	} else {
		Write-Host "✗ .env.example no encontrado" -ForegroundColor Red
	}
}

# Resumen final
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "✅ Configuración completada" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Comandos disponibles:" -ForegroundColor White
Write-Host ""
Write-Host "  Pruebas unitarias:" -ForegroundColor Yellow
Write-Host "    npm test              # Modo watch"
Write-Host "    npm run test:run      # Una sola ejecución"
Write-Host "    npm run test:coverage # Con cobertura"
Write-Host ""
Write-Host "  Pruebas de rendimiento:" -ForegroundColor Yellow
Write-Host "    npm run k6            # Prueba de carga"
Write-Host "    npm run k6:stress     # Prueba de estrés"
Write-Host "    npm run k6:spike      # Prueba de picos"
Write-Host ""
Write-Host "  Pruebas de seguridad:" -ForegroundColor Yellow
Write-Host "    npm run security:scan # Escanear repositorio"
Write-Host ""
Write-Host "📖 Para más información, consulta GUIA_TESTING.md" -ForegroundColor Cyan
Write-Host ""


