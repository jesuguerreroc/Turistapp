/**
 * K6 - Prueba de Carga (Load Test)
 * Simula tráfico normal del sistema para verificar que puede manejar la carga esperada
 */

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Métrica personalizada para errores
const errorRate = new Rate('errors');

// Configuración de la prueba
export const options = {
	stages: [
		{ duration: '30s', target: 10 },  // Ramp-up a 10 usuarios en 30s
		{ duration: '1m', target: 10 },   // Mantener 10 usuarios por 1 minuto
		{ duration: '30s', target: 30 },  // Ramp-up a 30 usuarios en 30s
		{ duration: '2m', target: 30 },   // Mantener 30 usuarios por 2 minutos
		{ duration: '30s', target: 0 },   // Ramp-down a 0 usuarios
	],
	thresholds: {
		http_req_duration: ['p(95)<2000'], // 95% de las peticiones deben completarse en menos de 2s
		http_req_failed: ['rate<0.1'],     // Menos del 10% de peticiones pueden fallar
		errors: ['rate<0.1'],              // Menos del 10% de errores en validaciones
	},
};

// URL base - ajustar según tu entorno
const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
	// Escenario 1: Visitar la página principal
	let response = http.get(BASE_URL);
	let success = check(response, {
		'Home page loaded': (r) => r.status === 200,
		'Response time < 2s': (r) => r.timings.duration < 2000,
	});
	errorRate.add(!success);
	sleep(1);

	// Escenario 2: Ver listado de destinos
	response = http.get(`${BASE_URL}/destinations`);
	success = check(response, {
		'Destinations page loaded': (r) => r.status === 200,
		'Response time < 2s': (r) => r.timings.duration < 2000,
	});
	errorRate.add(!success);
	sleep(2);

	// Escenario 3: Ver detalle de un destino (simulado)
	// En producción, necesitarías IDs reales de destinos
	response = http.get(`${BASE_URL}/destinations/1`);
	check(response, {
		'Destination detail page accessible': (r) => r.status === 200 || r.status === 404,
	});
	sleep(3);

	// Escenario 4: Ver página "Acerca de"
	response = http.get(`${BASE_URL}/about`);
	success = check(response, {
		'About page loaded': (r) => r.status === 200,
	});
	errorRate.add(!success);
	sleep(2);

	// Escenario 5: Intentar acceder a página de login
	response = http.get(`${BASE_URL}/login`);
	success = check(response, {
		'Login page loaded': (r) => r.status === 200,
	});
	errorRate.add(!success);
	sleep(1);
}

export function handleSummary(data) {
	return {
		'tests/performance/results/load-test-summary.json': JSON.stringify(data),
		stdout: textSummary(data, { indent: ' ', enableColors: true }),
	};
}

function textSummary(data, { indent = '', enableColors = false } = {}) {
	const colors = enableColors ? {
		reset: '\x1b[0m',
		green: '\x1b[32m',
		red: '\x1b[31m',
		yellow: '\x1b[33m',
	} : { reset: '', green: '', red: '', yellow: '' };

	let summary = '\n' + indent + '📊 Resumen de Prueba de Carga\n';
	summary += indent + '================================\n\n';

	// Información general
	const metrics = data.metrics;
	const httpReqs = metrics.http_reqs?.values?.count || 0;
	const failRate = metrics.http_req_failed?.values?.rate || 0;
	
	summary += indent + `🔹 Total de peticiones: ${httpReqs}\n`;
	summary += indent + `🔹 Peticiones exitosas: ${(httpReqs * (1 - failRate)).toFixed(0)}\n`;
	summary += indent + `🔹 Peticiones fallidas: ${(httpReqs * failRate).toFixed(0)}\n`;
	summary += indent + `🔹 Tasa de error: ${(failRate * 100).toFixed(2)}%\n\n`;

	// Tiempos de respuesta
	const duration = metrics.http_req_duration?.values || {};
	summary += indent + '⏱️  Tiempos de respuesta:\n';
	summary += indent + `   - Promedio: ${(duration.avg || 0).toFixed(2)}ms\n`;
	summary += indent + `   - Mínimo: ${(duration.min || 0).toFixed(2)}ms\n`;
	summary += indent + `   - Máximo: ${(duration.max || 0).toFixed(2)}ms\n`;
	summary += indent + `   - p(95): ${(duration['p(95)'] || 0).toFixed(2)}ms\n`;
	
	// p(99) es opcional, solo mostrar si existe
	if (duration['p(99)'] !== undefined) {
		summary += indent + `   - p(99): ${duration['p(99)'].toFixed(2)}ms\n`;
	}
	summary += '\n';

	// Evaluación de thresholds
	const thresholds = data.thresholds || {};
	const thresholdsPassed = Object.values(thresholds).every(t => t?.ok);
	summary += indent + `${thresholdsPassed ? colors.green + '✅ Todas las métricas están dentro de los umbrales' : colors.red + '❌ Algunas métricas excedieron los umbrales'}${colors.reset}\n`;

	return summary;
}

