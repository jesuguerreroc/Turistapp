# Script de Reporte de Seguridad Completo para TuristApp
# Ejecuta todas las pruebas de seguridad y genera un reporte

Write-Host "[SEGURIDAD] REPORTE DE SEGURIDAD - TuristApp" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

$reportDate = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$dateStamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
$reportFile = "security-report-$dateStamp.txt"

# Funcion para escribir en consola y archivo
function Write-Report {
	param($Message, $Color = "White")
	Write-Host $Message -ForegroundColor $Color
	Add-Content -Path $reportFile -Value $Message
}

# Iniciar reporte
Write-Report "Fecha: $reportDate"
Write-Report "========================================`n"

# 1. Deteccion de Secretos (Gitleaks)
Write-Report "`n[1] DETECCION DE SECRETOS (Gitleaks)" "Yellow"
Write-Report "--------------------------------------"
try {
	$gitleaksResult = gitleaks detect --source . --verbose --no-git 2>&1
	if ($LASTEXITCODE -eq 0) {
		Write-Report "[OK] No se encontraron secretos expuestos" "Green"
	} else {
		Write-Report "[ADVERTENCIA] Se encontraron secretos (revisar si son .env local)" "Yellow"
	}
} catch {
	Write-Report "[ERROR] Error ejecutando Gitleaks o no esta instalado" "Red"
}

# 2. Auditoria de Dependencias (npm audit)
Write-Report "`n[2] AUDITORIA DE DEPENDENCIAS (npm audit)" "Yellow"
Write-Report "--------------------------------------"
try {
	$auditResult = npm audit --json | ConvertFrom-Json
	$vulnerabilities = $auditResult.metadata.vulnerabilities
	
	$critical = $vulnerabilities.critical
	$high = $vulnerabilities.high
	$moderate = $vulnerabilities.moderate
	$low = $vulnerabilities.low
	
	$total = $critical + $high + $moderate + $low
	Write-Report "Total de vulnerabilidades: $total"
	
	if ($critical -gt 0) {
		Write-Report "  - Criticas: $critical" "Red"
	} else {
		Write-Report "  - Criticas: $critical" "Green"
	}
	
	if ($high -gt 0) {
		Write-Report "  - Altas: $high" "Red"
	} else {
		Write-Report "  - Altas: $high" "Green"
	}
	
	if ($moderate -gt 0) {
		Write-Report "  - Moderadas: $moderate" "Yellow"
	} else {
		Write-Report "  - Moderadas: $moderate" "Green"
	}
	
	if ($low -gt 0) {
		Write-Report "  - Bajas: $low" "Yellow"
	} else {
		Write-Report "  - Bajas: $low" "Green"
	}
	
	if (($critical + $high) -gt 0) {
		Write-Report "`n[ACCION REQUERIDA] Ejecutar: npm audit fix" "Yellow"
	} else {
		Write-Report "`n[OK] No hay vulnerabilidades criticas o altas" "Green"
	}
} catch {
	Write-Report "[ERROR] Error ejecutando npm audit" "Red"
}

# 3. Dependencias Desactualizadas
Write-Report "`n[3] DEPENDENCIAS DESACTUALIZADAS" "Yellow"
Write-Report "--------------------------------------"
try {
	$outdated = npm outdated 2>&1
	if ($LASTEXITCODE -eq 1) {
		$outdatedLines = ($outdated -split "`n").Count - 1
		Write-Report "[ADVERTENCIA] Hay $outdatedLines paquetes desactualizados" "Yellow"
		Write-Report "Ejecutar: npm run security:dependencies"
	} else {
		Write-Report "[OK] Todas las dependencias estan actualizadas" "Green"
	}
} catch {
	Write-Report "[ERROR] Error verificando dependencias" "Red"
}

# 4. Analisis de Codigo (ESLint)
Write-Report "`n[4] ANALISIS DE CODIGO (ESLint)" "Yellow"
Write-Report "--------------------------------------"
try {
	$lintOutput = npm run lint --silent 2>&1
	if ($LASTEXITCODE -eq 0) {
		Write-Report "[OK] No se encontraron problemas de linting" "Green"
	} else {
		Write-Report "[ADVERTENCIA] Se encontraron problemas de linting" "Yellow"
		Write-Report "Ejecutar: npm run lint"
	}
} catch {
	Write-Report "[ERROR] Error ejecutando linter" "Red"
}

# 5. Tests Unitarios
Write-Report "`n[5] TESTS UNITARIOS" "Yellow"
Write-Report "--------------------------------------"
try {
	$testOutput = npm run test:run --silent 2>&1
	if ($LASTEXITCODE -eq 0) {
		Write-Report "[OK] Todos los tests pasaron" "Green"
	} else {
		Write-Report "[ERROR] Algunos tests fallaron" "Red"
		Write-Report "Ejecutar: npm test"
	}
} catch {
	Write-Report "[ERROR] Error ejecutando tests" "Red"
}

# Resumen Final
Write-Report "`n========================================" "Cyan"
Write-Report "RESUMEN DE SEGURIDAD" "Cyan"
Write-Report "========================================" "Cyan"
Write-Report ""
Write-Report "[INFO] Reporte generado: $reportFile" "Green"
Write-Report ""
Write-Report "[DOCS] Para mas informacion, consulta:" "Cyan"
Write-Report "  - GUIA_SEGURIDAD_COMPLETA.md"
Write-Report "  - tests/RESUMEN_SEGURIDAD.md"
Write-Report ""
Write-Report "[OK] Reporte completo guardado en: $reportFile" "Green"
Write-Host ""
Write-Host "Presiona cualquier tecla para continuar..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
