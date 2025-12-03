/**
 * K6 - Prueba de Picos (Spike Test)
 * Simula picos repentinos de tráfico para verificar cómo se recupera el sistema
 */

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

const errorRate = new Rate('errors');

export const options = {
	stages: [
		{ duration: '30s', target: 10 },   // Tráfico normal
		{ duration: '30s', target: 10 },   // Mantener tráfico normal
		{ duration: '10s', target: 200 },  // Pico repentino a 200 usuarios
		{ duration: '1m', target: 200 },   // Mantener el pico
		{ duration: '30s', target: 10 },   // Bajar rápidamente
		{ duration: '30s', target: 10 },   // Recuperación
		{ duration: '10s', target: 0 },    // Finalizar
	],
	thresholds: {
		http_req_duration: ['p(95)<5000'], // 95% debe completarse en menos de 5s (muy permisivo para picos)
		http_req_failed: ['rate<0.3'],     // Menos del 30% de peticiones pueden fallar
		errors: ['rate<0.3'],
	},
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
	// Durante picos, simular carga más intensa
	const response = http.get(BASE_URL);
	const success = check(response, {
		'Status is 200': (r) => r.status === 200,
		'Response time acceptable': (r) => r.timings.duration < 10000, // 10s máximo durante picos
	});
	errorRate.add(!success);

	// Visitar múltiples páginas rápidamente
	http.get(`${BASE_URL}/destinations`);
	http.get(`${BASE_URL}/about`);

	sleep(0.5); // Sleep más corto para simular usuarios más activos
}

export function handleSummary(data) {
	console.log('\n📊 Resumen de Prueba de Picos');
	console.log('================================\n');
	
	const metrics = data.metrics;
	const httpReqs = metrics.http_reqs?.values?.count || 0;
	const failRate = metrics.http_req_failed?.values?.rate || 0;
	const duration = metrics.http_req_duration?.values || {};
	
	console.log(`🔹 Total de peticiones: ${httpReqs}`);
	console.log(`🔹 Tasa de error: ${(failRate * 100).toFixed(2)}%`);
	console.log(`🔹 Tiempo promedio: ${(duration.avg || 0).toFixed(2)}ms`);
	console.log(`🔹 Tiempo máximo: ${(duration.max || 0).toFixed(2)}ms`);
	console.log(`🔹 p(95): ${(duration['p(95)'] || 0).toFixed(2)}ms`);
	
	if (duration['p(99)'] !== undefined) {
		console.log(`🔹 p(99): ${duration['p(99)'].toFixed(2)}ms`);
	}
	console.log('');

	const thresholds = data.thresholds || {};
	const thresholdsPassed = Object.values(thresholds).every(t => t?.ok);
	console.log(thresholdsPassed ? '✅ El sistema manejó el pico correctamente' : '⚠️  El sistema tuvo problemas durante el pico');

	return {
		'tests/performance/results/spike-test-summary.json': JSON.stringify(data),
	};
}

