#!/bin/bash

# Script de Reporte de Seguridad Completo para TuristApp
# Ejecuta todas las pruebas de seguridad y genera un reporte

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

echo -e "${CYAN}🔒 REPORTE DE SEGURIDAD - TuristApp${NC}"
echo -e "${CYAN}====================================${NC}"
echo ""

REPORT_DATE=$(date '+%Y-%m-%d %H:%M:%S')
REPORT_FILE="security-report-$(date '+%Y-%m-%d-%H%M%S').txt"

# Función para escribir en consola y archivo
write_report() {
	echo -e "$1"
	echo -e "$1" | sed 's/\x1b\[[0-9;]*m//g' >> "$REPORT_FILE"
}

# Iniciar reporte
write_report "Fecha: $REPORT_DATE"
write_report "========================================\n"

# 1. Detección de Secretos (Gitleaks)
write_report "\n${YELLOW}🔍 1. DETECCIÓN DE SECRETOS (Gitleaks)${NC}"
write_report "--------------------------------------"
if command -v gitleaks &> /dev/null; then
	if gitleaks detect --source . --verbose --no-git > /dev/null 2>&1; then
		write_report "${GREEN}✅ No se encontraron secretos expuestos${NC}"
	else
		write_report "${YELLOW}⚠️  Se encontraron secretos (revisar si son .env local)${NC}"
	fi
else
	write_report "${RED}❌ Gitleaks no está instalado${NC}"
fi

# 2. Auditoría de Dependencias (npm audit)
write_report "\n${YELLOW}📦 2. AUDITORÍA DE DEPENDENCIAS (npm audit)${NC}"
write_report "--------------------------------------"
if command -v npm &> /dev/null; then
	AUDIT_JSON=$(npm audit --json 2>/dev/null)
	CRITICAL=$(echo "$AUDIT_JSON" | jq -r '.metadata.vulnerabilities.critical // 0')
	HIGH=$(echo "$AUDIT_JSON" | jq -r '.metadata.vulnerabilities.high // 0')
	MODERATE=$(echo "$AUDIT_JSON" | jq -r '.metadata.vulnerabilities.moderate // 0')
	LOW=$(echo "$AUDIT_JSON" | jq -r '.metadata.vulnerabilities.low // 0')
	
	TOTAL=$((CRITICAL + HIGH + MODERATE + LOW))
	write_report "Total de vulnerabilidades: $TOTAL"
	
	if [ "$CRITICAL" -gt 0 ]; then
		write_report "${RED}  - Críticas: $CRITICAL${NC}"
	else
		write_report "${GREEN}  - Críticas: $CRITICAL${NC}"
	fi
	
	if [ "$HIGH" -gt 0 ]; then
		write_report "${RED}  - Altas: $HIGH${NC}"
	else
		write_report "${GREEN}  - Altas: $HIGH${NC}"
	fi
	
	if [ "$MODERATE" -gt 0 ]; then
		write_report "${YELLOW}  - Moderadas: $MODERATE${NC}"
	else
		write_report "${GREEN}  - Moderadas: $MODERATE${NC}"
	fi
	
	if [ "$LOW" -gt 0 ]; then
		write_report "${YELLOW}  - Bajas: $LOW${NC}"
	else
		write_report "${GREEN}  - Bajas: $LOW${NC}"
	fi
	
	if [ $((CRITICAL + HIGH)) -gt 0 ]; then
		write_report "\n${YELLOW}⚠️  ACCIÓN REQUERIDA: Ejecutar 'npm audit fix'${NC}"
	else
		write_report "\n${GREEN}✅ No hay vulnerabilidades críticas o altas${NC}"
	fi
else
	write_report "${RED}❌ npm no está instalado${NC}"
fi

# 3. Dependencias Desactualizadas
write_report "\n${YELLOW}📝 3. DEPENDENCIAS DESACTUALIZADAS${NC}"
write_report "--------------------------------------"
if command -v npm &> /dev/null; then
	OUTDATED_COUNT=$(npm outdated 2>/dev/null | wc -l)
	if [ "$OUTDATED_COUNT" -gt 1 ]; then
		write_report "${YELLOW}⚠️  Hay $((OUTDATED_COUNT - 1)) paquetes desactualizados${NC}"
		write_report "Ejecutar 'npm run security:dependencies' para ver detalles"
	else
		write_report "${GREEN}✅ Todas las dependencias están actualizadas${NC}"
	fi
else
	write_report "${RED}❌ npm no está instalado${NC}"
fi

# 4. Análisis de Código (ESLint)
write_report "\n${YELLOW}🔬 4. ANÁLISIS DE CÓDIGO (ESLint)${NC}"
write_report "--------------------------------------"
if npm run lint > /dev/null 2>&1; then
	write_report "${GREEN}✅ No se encontraron problemas de linting${NC}"
else
	write_report "${YELLOW}⚠️  Se encontraron problemas de linting${NC}"
	write_report "Ejecutar 'npm run lint' para ver detalles"
fi

# 5. Tests Unitarios
write_report "\n${YELLOW}🧪 5. TESTS UNITARIOS${NC}"
write_report "--------------------------------------"
if npm run test:run > /dev/null 2>&1; then
	write_report "${GREEN}✅ Todos los tests pasaron${NC}"
else
	write_report "${RED}❌ Algunos tests fallaron${NC}"
	write_report "Ejecutar 'npm test' para ver detalles"
fi

# Resumen Final
write_report "\n${CYAN}========================================${NC}"
write_report "${CYAN}RESUMEN DE SEGURIDAD${NC}"
write_report "${CYAN}========================================${NC}"
write_report ""
write_report "${GREEN}📊 Reporte generado: $REPORT_FILE${NC}"
write_report ""
write_report "${CYAN}📚 Para más información, consulta:${NC}"
write_report "  - GUIA_SEGURIDAD_COMPLETA.md"
write_report "  - tests/RESUMEN_SEGURIDAD.md"
write_report ""
write_report "${GREEN}✅ Reporte completo guardado en: $REPORT_FILE${NC}"
echo ""


