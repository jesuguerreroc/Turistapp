#!/bin/bash

# Script de instalación de herramientas de testing
# Para Windows, ejecutar en Git Bash o WSL

echo "🧪 Configurando herramientas de testing para TuristApp..."
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Función para verificar si un comando existe
command_exists() {
	command -v "$1" >/dev/null 2>&1
}

# Verificar Node.js
echo "📦 Verificando Node.js..."
if command_exists node; then
	NODE_VERSION=$(node -v)
	echo -e "${GREEN}✓ Node.js instalado: $NODE_VERSION${NC}"
else
	echo -e "${RED}✗ Node.js no está instalado${NC}"
	echo "Por favor instala Node.js desde https://nodejs.org/"
	exit 1
fi

# Instalar dependencias de npm
echo ""
echo "📦 Instalando dependencias de npm..."
npm install
if [ $? -eq 0 ]; then
	echo -e "${GREEN}✓ Dependencias de npm instaladas${NC}"
else
	echo -e "${RED}✗ Error al instalar dependencias de npm${NC}"
	exit 1
fi

# Verificar/Instalar K6
echo ""
echo "⚡ Verificando K6..."
if command_exists k6; then
	K6_VERSION=$(k6 version)
	echo -e "${GREEN}✓ K6 instalado: $K6_VERSION${NC}"
else
	echo -e "${YELLOW}⚠ K6 no está instalado${NC}"
	echo "Instalando K6..."
	
	# Detectar sistema operativo
	if [[ "$OSTYPE" == "linux-gnu"* ]]; then
		# Linux
		sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
		echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
		sudo apt-get update
		sudo apt-get install k6
	elif [[ "$OSTYPE" == "darwin"* ]]; then
		# macOS
		if command_exists brew; then
			brew install k6
		else
			echo -e "${RED}✗ Homebrew no está instalado. Instálalo desde https://brew.sh/${NC}"
			echo "O instala K6 manualmente desde https://k6.io/docs/getting-started/installation/"
			exit 1
		fi
	else
		echo -e "${YELLOW}⚠ Sistema operativo no soportado para instalación automática${NC}"
		echo "Por favor instala K6 manualmente desde: https://k6.io/docs/getting-started/installation/"
		echo ""
		echo "Windows (Chocolatey): choco install k6"
		echo "Windows (Winget): winget install k6"
	fi
	
	# Verificar instalación
	if command_exists k6; then
		echo -e "${GREEN}✓ K6 instalado correctamente${NC}"
	else
		echo -e "${RED}✗ Error al instalar K6${NC}"
		echo "Instala K6 manualmente desde: https://k6.io/docs/getting-started/installation/"
	fi
fi

# Verificar/Instalar Gitleaks
echo ""
echo "🔒 Verificando Gitleaks..."
if command_exists gitleaks; then
	GITLEAKS_VERSION=$(gitleaks version)
	echo -e "${GREEN}✓ Gitleaks instalado: $GITLEAKS_VERSION${NC}"
else
	echo -e "${YELLOW}⚠ Gitleaks no está instalado${NC}"
	echo "Instalando Gitleaks..."
	
	# Detectar sistema operativo
	if [[ "$OSTYPE" == "linux-gnu"* ]]; then
		# Linux
		wget https://github.com/gitleaks/gitleaks/releases/latest/download/gitleaks_linux_x64.tar.gz
		tar -xzf gitleaks_linux_x64.tar.gz
		sudo mv gitleaks /usr/local/bin/
		rm gitleaks_linux_x64.tar.gz
	elif [[ "$OSTYPE" == "darwin"* ]]; then
		# macOS
		if command_exists brew; then
			brew install gitleaks
		else
			echo -e "${RED}✗ Homebrew no está instalado. Instálalo desde https://brew.sh/${NC}"
			echo "O instala Gitleaks manualmente desde https://github.com/gitleaks/gitleaks"
			exit 1
		fi
	else
		echo -e "${YELLOW}⚠ Sistema operativo no soportado para instalación automática${NC}"
		echo "Por favor instala Gitleaks manualmente desde: https://github.com/gitleaks/gitleaks"
		echo ""
		echo "Windows (Chocolatey): choco install gitleaks"
		echo "Windows (Scoop): scoop install gitleaks"
	fi
	
	# Verificar instalación
	if command_exists gitleaks; then
		echo -e "${GREEN}✓ Gitleaks instalado correctamente${NC}"
	else
		echo -e "${RED}✗ Error al instalar Gitleaks${NC}"
		echo "Instala Gitleaks manualmente desde: https://github.com/gitleaks/gitleaks"
	fi
fi

# Crear directorios necesarios
echo ""
echo "📁 Creando directorios necesarios..."
mkdir -p tests/performance/results
echo -e "${GREEN}✓ Directorios creados${NC}"

# Verificar archivo .env
echo ""
echo "🔑 Verificando configuración de entorno..."
if [ -f ".env" ]; then
	echo -e "${GREEN}✓ Archivo .env encontrado${NC}"
else
	echo -e "${YELLOW}⚠ Archivo .env no encontrado${NC}"
	echo "Creando .env desde .env.example..."
	if [ -f ".env.example" ]; then
		cp .env.example .env
		echo -e "${GREEN}✓ Archivo .env creado${NC}"
		echo -e "${YELLOW}⚠ Por favor edita .env con tus credenciales de Supabase${NC}"
	else
		echo -e "${RED}✗ .env.example no encontrado${NC}"
	fi
fi

# Resumen final
echo ""
echo "=========================================="
echo -e "${GREEN}✅ Configuración completada${NC}"
echo "=========================================="
echo ""
echo "Comandos disponibles:"
echo ""
echo "  Pruebas unitarias:"
echo "    npm test              # Modo watch"
echo "    npm run test:run      # Una sola ejecución"
echo "    npm run test:coverage # Con cobertura"
echo ""
echo "  Pruebas de rendimiento:"
echo "    npm run k6            # Prueba de carga"
echo "    npm run k6:stress     # Prueba de estrés"
echo "    npm run k6:spike      # Prueba de picos"
echo ""
echo "  Pruebas de seguridad:"
echo "    npm run security:scan # Escanear repositorio"
echo ""
echo "📖 Para más información, consulta GUIA_TESTING.md"
echo ""


