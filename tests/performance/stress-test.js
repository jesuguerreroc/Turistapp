/**
 * K6 - Prueba de Estrés (Stress Test)
 * Incrementa la carga progresivamente para encontrar el punto de quiebre del sistema
 */

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

const errorRate = new Rate('errors');

export const options = {
	stages: [
		{ duration: '1m', target: 20 },   // Ramp-up a 20 usuarios
		{ duration: '2m', target: 20 },   // Mantener 20 usuarios
		{ duration: '1m', target: 50 },   // Ramp-up a 50 usuarios
		{ duration: '2m', target: 50 },   // Mantener 50 usuarios
		{ duration: '1m', target: 100 },  // Ramp-up a 100 usuarios (estrés)
		{ duration: '3m', target: 100 },  // Mantener 100 usuarios (estrés)
		{ duration: '1m', target: 150 },  // Ramp-up a 150 usuarios (estrés extremo)
		{ duration: '2m', target: 150 },  // Mantener 150 usuarios
		{ duration: '1m', target: 0 },    // Ramp-down a 0 usuarios
	],
	thresholds: {
		http_req_duration: ['p(95)<3000'], // 95% debe completarse en menos de 3s (más permisivo)
		http_req_failed: ['rate<0.2'],     // Menos del 20% de peticiones pueden fallar
		errors: ['rate<0.2'],
	},
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
	// Simular navegación de usuario real con diferentes rutas
	const scenarios = [
		() => visitHome(),
		() => browseDestinations(),
		() => viewDestinationDetail(),
		() => checkAboutPage(),
	];

	// Ejecutar un escenario aleatorio
	const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
	scenario();

	sleep(Math.random() * 3 + 1); // Sleep aleatorio entre 1-4 segundos
}

function visitHome() {
	const response = http.get(BASE_URL);
	const success = check(response, {
		'Home status is 200': (r) => r.status === 200,
	});
	errorRate.add(!success);
}

function browseDestinations() {
	const response = http.get(`${BASE_URL}/destinations`);
	const success = check(response, {
		'Destinations status is 200': (r) => r.status === 200,
	});
	errorRate.add(!success);
}

function viewDestinationDetail() {
	// Simular visita a diferentes destinos
	const destinationId = Math.floor(Math.random() * 10) + 1;
	const response = http.get(`${BASE_URL}/destinations/${destinationId}`);
	check(response, {
		'Destination detail accessible': (r) => r.status === 200 || r.status === 404,
	});
}

function checkAboutPage() {
	const response = http.get(`${BASE_URL}/about`);
	const success = check(response, {
		'About status is 200': (r) => r.status === 200,
	});
	errorRate.add(!success);
}

export function handleSummary(data) {
	console.log('\n📊 Resumen de Prueba de Estrés');
	console.log('================================\n');
	
	const metrics = data.metrics;
	const httpReqs = metrics.http_reqs?.values?.count || 0;
	const failRate = metrics.http_req_failed?.values?.rate || 0;
	const duration = metrics.http_req_duration?.values || {};
	
	console.log(`Total de peticiones: ${httpReqs}`);
	console.log(`Tasa de error: ${(failRate * 100).toFixed(2)}%`);
	console.log(`Tiempo promedio de respuesta: ${(duration.avg || 0).toFixed(2)}ms`);
	console.log(`p(95): ${(duration['p(95)'] || 0).toFixed(2)}ms`);
	
	if (duration['p(99)'] !== undefined) {
		console.log(`p(99): ${duration['p(99)'].toFixed(2)}ms`);
	}
	console.log('');

	return {
		'tests/performance/results/stress-test-summary.json': JSON.stringify(data),
	};
}

