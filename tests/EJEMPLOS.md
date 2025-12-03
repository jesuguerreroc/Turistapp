# 📝 Ejemplos de Pruebas - TuristApp

Esta guía muestra ejemplos prácticos de cómo escribir diferentes tipos de pruebas.

---

## 🧪 Pruebas Unitarias

### Ejemplo 1: Probar una función simple

```typescript
// src/lib/math.ts
export function sumar(a: number, b: number): number {
	return a + b;
}

// tests/unit/math.test.ts
import { describe, it, expect } from 'vitest';
import { sumar } from '@/lib/math';

describe('Función sumar', () => {
	it('debe sumar dos números positivos', () => {
		expect(sumar(2, 3)).toBe(5);
	});

	it('debe sumar números negativos', () => {
		expect(sumar(-2, -3)).toBe(-5);
	});

	it('debe manejar cero', () => {
		expect(sumar(0, 5)).toBe(5);
	});
});
```

### Ejemplo 2: Probar funciones asíncronas

```typescript
// src/lib/api.ts
export async function fetchUser(id: string) {
	const response = await fetch(`/api/users/${id}`);
	return response.json();
}

// tests/unit/api.test.ts
import { describe, it, expect, vi } from 'vitest';
import { fetchUser } from '@/lib/api';

// Mock de fetch
global.fetch = vi.fn();

describe('fetchUser', () => {
	it('debe obtener datos del usuario', async () => {
		const mockUser = { id: '1', name: 'Juan' };
		
		(fetch as any).mockResolvedValueOnce({
			json: async () => mockUser,
		});

		const user = await fetchUser('1');
		
		expect(user).toEqual(mockUser);
		expect(fetch).toHaveBeenCalledWith('/api/users/1');
	});

	it('debe manejar errores', async () => {
		(fetch as any).mockRejectedValueOnce(new Error('Network error'));

		await expect(fetchUser('1')).rejects.toThrow('Network error');
	});
});
```

### Ejemplo 3: Probar hooks personalizados

```typescript
// src/hooks/useCounter.ts
import { useState } from 'react';

export function useCounter(initial = 0) {
	const [count, setCount] = useState(initial);

	const increment = () => setCount(c => c + 1);
	const decrement = () => setCount(c => c - 1);
	const reset = () => setCount(initial);

	return { count, increment, decrement, reset };
}

// tests/hooks/useCounter.test.ts
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCounter } from '@/hooks/useCounter';

describe('useCounter', () => {
	it('debe inicializar con valor por defecto', () => {
		const { result } = renderHook(() => useCounter());
		expect(result.current.count).toBe(0);
	});

	it('debe inicializar con valor personalizado', () => {
		const { result } = renderHook(() => useCounter(10));
		expect(result.current.count).toBe(10);
	});

	it('debe incrementar el contador', () => {
		const { result } = renderHook(() => useCounter());
		
		act(() => {
			result.current.increment();
		});
		
		expect(result.current.count).toBe(1);
	});

	it('debe decrementar el contador', () => {
		const { result } = renderHook(() => useCounter(5));
		
		act(() => {
			result.current.decrement();
		});
		
		expect(result.current.count).toBe(4);
	});

	it('debe resetear al valor inicial', () => {
		const { result } = renderHook(() => useCounter(10));
		
		act(() => {
			result.current.increment();
			result.current.increment();
			result.current.reset();
		});
		
		expect(result.current.count).toBe(10);
	});
});
```

---

## ⚛️ Pruebas de Componentes

### Ejemplo 1: Componente simple

```typescript
// src/components/Greeting.tsx
interface GreetingProps {
	name: string;
}

export function Greeting({ name }: GreetingProps) {
	return <h1>Hola, {name}!</h1>;
}

// tests/components/Greeting.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Greeting } from '@/components/Greeting';

describe('Componente Greeting', () => {
	it('debe renderizar el nombre correctamente', () => {
		render(<Greeting name="Juan" />);
		expect(screen.getByText('Hola, Juan!')).toBeInTheDocument();
	});

	it('debe manejar nombres con caracteres especiales', () => {
		render(<Greeting name="José María" />);
		expect(screen.getByText('Hola, José María!')).toBeInTheDocument();
	});
});
```

### Ejemplo 2: Componente con interacción

```typescript
// src/components/Counter.tsx
import { useState } from 'react';

export function Counter() {
	const [count, setCount] = useState(0);

	return (
		<div>
			<p>Contador: {count}</p>
			<button onClick={() => setCount(count + 1)}>Incrementar</button>
			<button onClick={() => setCount(count - 1)}>Decrementar</button>
		</div>
	);
}

// tests/components/Counter.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from '@/components/Counter';

describe('Componente Counter', () => {
	it('debe inicializar en 0', () => {
		render(<Counter />);
		expect(screen.getByText('Contador: 0')).toBeInTheDocument();
	});

	it('debe incrementar al hacer clic', () => {
		render(<Counter />);
		const button = screen.getByText('Incrementar');
		
		fireEvent.click(button);
		expect(screen.getByText('Contador: 1')).toBeInTheDocument();
		
		fireEvent.click(button);
		expect(screen.getByText('Contador: 2')).toBeInTheDocument();
	});

	it('debe decrementar al hacer clic', () => {
		render(<Counter />);
		const button = screen.getByText('Decrementar');
		
		fireEvent.click(button);
		expect(screen.getByText('Contador: -1')).toBeInTheDocument();
	});
});
```

### Ejemplo 3: Componente con formulario

```typescript
// src/components/LoginForm.tsx
import { useState } from 'react';

interface LoginFormProps {
	onSubmit: (email: string, password: string) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(email, password);
	};

	return (
		<form onSubmit={handleSubmit}>
			<input
				type="email"
				placeholder="Email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<input
				type="password"
				placeholder="Contraseña"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
			/>
			<button type="submit">Iniciar sesión</button>
		</form>
	);
}

// tests/components/LoginForm.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '@/components/LoginForm';

describe('Componente LoginForm', () => {
	it('debe renderizar los campos del formulario', () => {
		render(<LoginForm onSubmit={() => {}} />);
		
		expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
		expect(screen.getByPlaceholderText('Contraseña')).toBeInTheDocument();
		expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
	});

	it('debe permitir escribir en los inputs', async () => {
		const user = userEvent.setup();
		render(<LoginForm onSubmit={() => {}} />);
		
		const emailInput = screen.getByPlaceholderText('Email');
		const passwordInput = screen.getByPlaceholderText('Contraseña');
		
		await user.type(emailInput, 'test@example.com');
		await user.type(passwordInput, 'password123');
		
		expect(emailInput).toHaveValue('test@example.com');
		expect(passwordInput).toHaveValue('password123');
	});

	it('debe llamar onSubmit con los valores correctos', async () => {
		const user = userEvent.setup();
		const handleSubmit = vi.fn();
		
		render(<LoginForm onSubmit={handleSubmit} />);
		
		await user.type(screen.getByPlaceholderText('Email'), 'test@example.com');
		await user.type(screen.getByPlaceholderText('Contraseña'), 'password123');
		await user.click(screen.getByText('Iniciar sesión'));
		
		expect(handleSubmit).toHaveBeenCalledWith('test@example.com', 'password123');
	});
});
```

---

## ⚡ Pruebas de Rendimiento (K6)

### Ejemplo 1: Test de API

```javascript
// tests/performance/api-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
	vus: 10,
	duration: '30s',
};

export default function () {
	const res = http.get('http://localhost:8080/api/destinations');
	
	check(res, {
		'status is 200': (r) => r.status === 200,
		'response time < 500ms': (r) => r.timings.duration < 500,
		'has destinations': (r) => JSON.parse(r.body).length > 0,
	});
	
	sleep(1);
}
```

### Ejemplo 2: Test con autenticación

```javascript
// tests/performance/auth-test.js
import http from 'k6/http';
import { check } from 'k6';

export default function () {
	// Login
	const loginRes = http.post('http://localhost:8080/api/auth/login', {
		email: 'test@example.com',
		password: 'password123',
	});

	check(loginRes, {
		'login successful': (r) => r.status === 200,
	});

	const token = JSON.parse(loginRes.body).token;

	// Request autenticado
	const authRes = http.get('http://localhost:8080/api/profile', {
		headers: {
			'Authorization': `Bearer ${token}`,
		},
	});

	check(authRes, {
		'authenticated request successful': (r) => r.status === 200,
	});
}
```

---

## 🔒 Configuración de Gitleaks

### Agregar regla personalizada

```toml
# .gitleaks.toml
[[rules]]
id = "mi-api-key-personalizada"
description = "API Key de Mi Servicio"
regex = '''(?i)mi_servicio_key['"]?\s*[:=]\s*['"]?[A-Za-z0-9_\-]{32}'''
tags = ["key", "mi-servicio"]
```

### Ignorar falso positivo específico

```toml
# .gitleaks.toml
[[allowlist.regexes]]
description = "Ignorar constante de prueba"
regex = '''TEST_API_KEY'''
paths = ['''tests/.*''']
```

---

## 📊 Matchers Comunes de Vitest

```typescript
// Igualdad
expect(value).toBe(5)                    // Igualdad estricta (===)
expect(value).toEqual({ a: 1 })          // Igualdad profunda
expect(value).not.toBe(null)             // Negación

// Números
expect(value).toBeGreaterThan(3)
expect(value).toBeLessThan(10)
expect(value).toBeCloseTo(0.3, 2)        // Float con precisión

// Strings
expect(text).toContain('palabra')
expect(text).toMatch(/patron/)
expect(text).toHaveLength(10)

// Arrays
expect(array).toContain(item)
expect(array).toHaveLength(5)
expect(array).toEqual(expect.arrayContaining([1, 2]))

// Objetos
expect(obj).toHaveProperty('name')
expect(obj).toMatchObject({ a: 1 })

// Booleanos
expect(value).toBeTruthy()
expect(value).toBeFalsy()
expect(value).toBeDefined()
expect(value).toBeNull()

// Funciones
expect(fn).toHaveBeenCalled()
expect(fn).toHaveBeenCalledTimes(2)
expect(fn).toHaveBeenCalledWith('arg1', 'arg2')

// Promesas
await expect(promise).resolves.toBe(value)
await expect(promise).rejects.toThrow()

// DOM (con @testing-library/jest-dom)
expect(element).toBeInTheDocument()
expect(element).toHaveClass('active')
expect(element).toHaveTextContent('Hello')
expect(element).toBeDisabled()
expect(element).toHaveValue('text')
```

---

## 🎯 Testing Best Practices

### ✅ Hacer

- Probar comportamiento, no implementación
- Usar nombres descriptivos para los tests
- Mantener tests simples y enfocados
- Usar arrange-act-assert (AAA) pattern
- Mockear dependencias externas
- Limpiar después de cada test

### ❌ Evitar

- Tests que dependen de otros tests
- Tests con lógica compleja
- Probar detalles de implementación
- Tests que fallan de forma intermitente
- Demasiados mocks (sobre-mocking)

---

## 📚 Recursos Adicionales

- [Vitest API Reference](https://vitest.dev/api/)
- [Testing Library Cheatsheet](https://testing-library.com/docs/react-testing-library/cheatsheet/)
- [K6 Examples](https://k6.io/docs/examples/)
- [Common Testing Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

---

¡Ahora puedes escribir pruebas completas para tu aplicación! 🎉

---

## 🎯 Diagrama de Casos de Uso

```mermaid
graph TB
    %% Actores
    Visitante([👤 Usuario Visitante])
    Viajero([👤 Usuario Registrado<br/>Viajero])
    Admin([👨‍💼 Administrador])

    %% Casos de Uso - Público
    subgraph "Funcionalidades Públicas"
        UC1[Ver Página de Inicio]
        UC2[Explorar Destinos]
        UC3[Ver Detalles de Destino]
        UC4[Ver Información Acerca de]
        UC5[Buscar Destinos]
        UC6[Filtrar Destinos]
        UC7[Ver Reseñas]
    end

    %% Casos de Uso - Autenticación
    subgraph "Autenticación"
        UC8[Registrarse]
        UC9[Iniciar Sesión]
        UC10[Cerrar Sesión]
        UC11[Recuperar Contraseña]
    end

    %% Casos de Uso - Viajero
    subgraph "Gestión de Paquetes y Reservas"
        UC12[Personalizar Paquete]
        UC13[Seleccionar Alojamiento]
        UC14[Seleccionar Transporte]
        UC15[Seleccionar Actividades]
        UC16[Agregar al Carrito]
        UC17[Ver Carrito]
        UC18[Modificar Carrito]
        UC19[Hacer Checkout]
        UC20[Procesar Pago]
        UC21[Ver Mis Reservas]
        UC22[Ver Detalle de Reserva]
        UC23[Cancelar Reserva]
        UC24[Dejar Reseña]
        UC25[Editar Perfil]
    end

    %% Casos de Uso - Administrador
    subgraph "Panel de Administración"
        UC26[Ver Dashboard]
        UC27[Ver Estadísticas]
    end

    subgraph "Gestión de Contenido"
        UC28[Gestionar Destinos]
        UC29[Crear/Editar Destino]
        UC30[Eliminar Destino]
        UC31[Gestionar Alojamientos]
        UC32[Crear/Editar Alojamiento]
        UC33[Eliminar Alojamiento]
        UC34[Gestionar Transportes]
        UC35[Crear/Editar Transporte]
        UC36[Eliminar Transporte]
        UC37[Gestionar Actividades]
        UC38[Crear/Editar Actividad]
        UC39[Eliminar Actividad]
        UC40[Gestionar Paquetes]
        UC41[Crear/Editar Paquete]
        UC42[Eliminar Paquete]
    end

    subgraph "Gestión Operativa"
        UC43[Gestionar Proveedores]
        UC44[Crear/Editar Proveedor]
        UC45[Eliminar Proveedor]
        UC46[Gestionar Usuarios]
        UC47[Ver Usuarios]
        UC48[Asignar Roles]
        UC49[Gestionar Reservas]
        UC50[Ver Todas las Reservas]
        UC51[Actualizar Estado Reserva]
        UC52[Gestionar Reseñas]
        UC53[Aprobar/Rechazar Reseñas]
        UC54[Eliminar Reseñas]
    end

    %% Relaciones Visitante
    Visitante --> UC1
    Visitante --> UC2
    Visitante --> UC3
    Visitante --> UC4
    Visitante --> UC5
    Visitante --> UC6
    Visitante --> UC7
    Visitante --> UC8
    Visitante --> UC9

    %% Relaciones Viajero (hereda de Visitante)
    Viajero --> UC1
    Viajero --> UC2
    Viajero --> UC3
    Viajero --> UC4
    Viajero --> UC5
    Viajero --> UC6
    Viajero --> UC7
    Viajero --> UC10
    Viajero --> UC11
    Viajero --> UC12
    Viajero --> UC13
    Viajero --> UC14
    Viajero --> UC15
    Viajero --> UC16
    Viajero --> UC17
    Viajero --> UC18
    Viajero --> UC19
    Viajero --> UC20
    Viajero --> UC21
    Viajero --> UC22
    Viajero --> UC23
    Viajero --> UC24
    Viajero --> UC25

    %% Relaciones Admin (hereda de Viajero)
    Admin --> UC26
    Admin --> UC27
    Admin --> UC28
    Admin --> UC29
    Admin --> UC30
    Admin --> UC31
    Admin --> UC32
    Admin --> UC33
    Admin --> UC34
    Admin --> UC35
    Admin --> UC36
    Admin --> UC37
    Admin --> UC38
    Admin --> UC39
    Admin --> UC40
    Admin --> UC41
    Admin --> UC42
    Admin --> UC43
    Admin --> UC44
    Admin --> UC45
    Admin --> UC46
    Admin --> UC47
    Admin --> UC48
    Admin --> UC49
    Admin --> UC50
    Admin --> UC51
    Admin --> UC52
    Admin --> UC53
    Admin --> UC54

    %% Extends y Include
    UC12 -.->|include| UC13
    UC12 -.->|include| UC14
    UC12 -.->|include| UC15
    UC19 -.->|include| UC20
    UC28 -.->|include| UC29
    UC28 -.->|include| UC30
    UC31 -.->|include| UC32
    UC31 -.->|include| UC33
    UC34 -.->|include| UC35
    UC34 -.->|include| UC36
    UC37 -.->|include| UC38
    UC37 -.->|include| UC39
    UC40 -.->|include| UC41
    UC40 -.->|include| UC42
    UC43 -.->|include| UC44
    UC43 -.->|include| UC45
    UC46 -.->|include| UC47
    UC46 -.->|include| UC48
    UC49 -.->|include| UC50
    UC49 -.->|include| UC51
    UC52 -.->|include| UC53
    UC52 -.->|include| UC54

    %% Estilos
    classDef actorStyle fill:#4A90E2,stroke:#2E5C8A,stroke-width:3px,color:#fff
    classDef publicStyle fill:#68D391,stroke:#38A169,stroke-width:2px
    classDef authStyle fill:#FBD38D,stroke:#DD6B20,stroke-width:2px
    classDef userStyle fill:#9F7AEA,stroke:#6B46C1,stroke-width:2px
    classDef adminStyle fill:#F687B3,stroke:#D53F8C,stroke-width:2px

    class Visitante,Viajero,Admin actorStyle
```

### Descripción de Actores

#### 👤 Usuario Visitante
Usuario no autenticado que puede navegar por la plataforma y ver contenido público.

#### 👤 Usuario Registrado (Viajero)
Usuario autenticado que puede personalizar y reservar paquetes turísticos.

#### 👨‍💼 Administrador
Usuario con privilegios administrativos que puede gestionar todo el contenido y operaciones de la plataforma.

### Flujos Principales

#### 1. Flujo de Reserva (Usuario Viajero)
1. Explorar destinos
2. Ver detalles del destino
3. Personalizar paquete (seleccionar alojamiento, transporte, actividades)
4. Agregar al carrito
5. Hacer checkout
6. Procesar pago
7. Ver confirmación de reserva

#### 2. Flujo de Gestión de Destino (Administrador)
1. Acceder al panel de administración
2. Gestionar destinos
3. Crear/editar destino con detalles
4. Asociar alojamientos, transportes y actividades
5. Publicar destino

#### 3. Flujo de Autenticación
1. Registrarse con datos personales
2. Verificar email
3. Iniciar sesión
4. Acceder a funcionalidades protegidas

---

## 📊 Diagramas de Secuencia (PlantUML)

### 1. Registro e Inicio de Sesión

```plantuml
@startuml Registro_e_Inicio_Sesion

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor Usuario as U
participant "Interfaz\nRegistro/Login" as UI
participant "AuthContext" as AC
participant "Supabase Auth" as SA
participant "Base de Datos" as DB

== Registro de Usuario ==

U -> UI: Ingresa datos\n(nombre, email, password)
UI -> UI: Validar formulario
alt Validación exitosa
    UI -> AC: signUp(email, password, full_name)
    AC -> SA: signUp()
    SA -> DB: Crear usuario en auth.users
    DB --> SA: Usuario creado
    SA -> DB: Crear perfil en profiles
    DB --> SA: Perfil creado
    SA --> AC: Usuario registrado
    AC --> UI: Registro exitoso
    UI --> U: Mostrar mensaje de éxito
    UI -> UI: Redirigir a /login
else Error en validación
    UI --> U: Mostrar error de validación
end

== Inicio de Sesión ==

U -> UI: Ingresa credenciales\n(email, password)
UI -> UI: Validar email
alt Email válido
    UI -> AC: signIn(email, password)
    AC -> SA: signInWithPassword()
    SA -> DB: Verificar credenciales
    DB --> SA: Credenciales válidas
    SA -> DB: Obtener perfil y roles
    DB --> SA: Datos del usuario
    SA --> AC: Sesión iniciada
    AC -> AC: Actualizar estado de autenticación
    AC --> UI: Usuario autenticado
    UI --> U: Redirigir a página principal
else Credenciales inválidas
    SA --> AC: Error de autenticación
    AC --> UI: Error
    UI --> U: Mostrar mensaje de error
end

@enduml
```

### 2. Personalización y Reserva de Paquete

```plantuml
@startuml Personalizacion_y_Reserva

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Usuario\nViajero" as U
participant "Página\nCustomizePackage" as CP
participant "CartContext" as CC
participant "Supabase Client" as SC
participant "Base de Datos" as DB

== Explorar y Personalizar Paquete ==

U -> CP: Selecciona destino
CP -> SC: Obtener destino por ID
SC -> DB: SELECT destination
DB --> SC: Datos del destino
SC --> CP: Información del destino

CP -> SC: Obtener alojamientos disponibles
SC -> DB: SELECT accommodations\nWHERE destination_id
DB --> SC: Lista de alojamientos
SC --> CP: Alojamientos disponibles

CP -> SC: Obtener transportes disponibles
SC -> DB: SELECT transports\nWHERE destination_id
DB --> SC: Lista de transportes
SC --> CP: Transportes disponibles

CP -> SC: Obtener actividades disponibles
SC -> DB: SELECT activities\nWHERE destination_id
DB --> SC: Lista de actividades
SC --> CP: Actividades disponibles

U -> CP: Selecciona fechas\n(startDate, endDate)
U -> CP: Selecciona número de viajeros
U -> CP: Selecciona alojamiento
U -> CP: Selecciona transporte (opcional)
U -> CP: Selecciona actividades (opcional)

CP -> CP: Validar fechas
CP -> CP: Calcular precio total
CP -> CP: Mostrar resumen del paquete

== Agregar al Carrito ==

U -> CP: Click "Agregar al Carrito"
CP -> CP: Validar selecciones requeridas
alt Selecciones válidas
    CP -> CC: addToCart(paquete)
    CC -> CC: Agregar item al carrito
    CC --> CP: Item agregado
    CP --> U: Mostrar confirmación
    CP -> CP: Redirigir a /cart
else Faltan selecciones
    CP --> U: Mostrar error de validación
end

@enduml
```

### 3. Checkout y Procesamiento de Pago

```plantuml
@startuml Checkout_y_Pago

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Usuario\nViajero" as U
participant "Página\nCheckout" as CH
participant "CartContext" as CC
participant "Supabase Client" as SC
participant "Base de Datos" as DB
participant "Email Service" as ES

== Proceso de Checkout ==

U -> CH: Accede a /checkout
CH -> CC: Obtener items del carrito
CC --> CH: Items y total

CH -> CH: Mostrar resumen de reserva
U -> CH: Ingresa solicitudes especiales (opcional)
U -> CH: Click "Confirmar Reserva"

CH -> CH: Validar usuario autenticado
alt Usuario autenticado
    CH -> CH: Procesar pago (simulado)
    
    loop Para cada item en carrito
        CH -> SC: Crear booking
        SC -> DB: INSERT INTO bookings\n(user_id, destination_id, ...)
        DB --> SC: Booking creado
        
        alt Hay actividades seleccionadas
            CH -> SC: Agregar actividades a booking
            SC -> DB: INSERT INTO booking_activities
            DB --> SC: Actividades agregadas
        end
    end
    
    CH -> SC: Obtener perfil del usuario
    SC -> DB: SELECT profile
    DB --> SC: Datos del perfil
    SC --> CH: Email del usuario
    
    CH -> ES: Enviar email de confirmación
    ES -> ES: Generar email con detalles
    ES --> CH: Email enviado
    
    CH -> CC: clearCart()
    CC -> CC: Vaciar carrito
    
    CH --> U: Mostrar confirmación de reserva
    CH -> CH: Redirigir a /reservations
else Usuario no autenticado
    CH --> U: Mostrar error\n"Debes iniciar sesión"
end

@enduml
```

### 4. Gestión de Destinos (Administrador)

```plantuml
@startuml Gestion_Destinos_Admin

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Administrador" as A
participant "Panel Admin\nDestinations" as AD
participant "Supabase Client" as SC
participant "Base de Datos" as DB

== Crear Nuevo Destino ==

A -> AD: Accede a gestión de destinos
AD -> SC: Verificar rol de admin
SC -> DB: SELECT user_roles\nWHERE role = 'admin'
DB --> SC: Rol confirmado
SC --> AD: Acceso autorizado

A -> AD: Click "Crear Destino"
A -> AD: Ingresa datos\n(nombre, descripción, país, ciudad)
A -> AD: Sube imagen (opcional)
A -> AD: Marca como destacado (opcional)
A -> AD: Click "Guardar"

AD -> SC: INSERT INTO destinations
SC -> DB: Crear registro de destino
DB --> SC: Destino creado
SC --> AD: ID del destino creado
AD --> A: Mostrar confirmación

== Editar Destino Existente ==

A -> AD: Selecciona destino a editar
AD -> SC: Obtener destino
SC -> DB: SELECT destination WHERE id
DB --> SC: Datos del destino
SC --> AD: Información del destino

A -> AD: Modifica datos
A -> AD: Click "Actualizar"

AD -> SC: UPDATE destinations\nSET ...
SC -> DB: Actualizar registro
DB --> SC: Destino actualizado
SC --> AD: Confirmación
AD --> A: Mostrar mensaje de éxito

== Eliminar Destino ==

A -> AD: Selecciona destino
A -> AD: Click "Eliminar"
AD -> AD: Confirmar eliminación
A -> AD: Confirma eliminación

AD -> SC: DELETE FROM destinations\nWHERE id
SC -> DB: Eliminar destino
DB --> SC: Destino eliminado
SC --> AD: Confirmación
AD --> A: Mostrar mensaje de éxito
AD -> AD: Actualizar lista de destinos

@enduml
```

### 5. Gestión de Reservas (Administrador)

```plantuml
@startuml Gestion_Reservas_Admin

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Administrador" as A
participant "Panel Admin\nBookings" as AB
participant "Supabase Client" as SC
participant "Base de Datos" as DB

== Ver Todas las Reservas ==

A -> AB: Accede a gestión de reservas
AB -> SC: Verificar rol de admin
SC -> DB: SELECT user_roles\nWHERE role = 'admin'
DB --> SC: Rol confirmado
SC --> AB: Acceso autorizado

AB -> SC: Obtener todas las reservas
SC -> DB: SELECT bookings\nJOIN profiles, destinations
DB --> SC: Lista de reservas con datos relacionados
SC --> AB: Reservas obtenidas
AB --> A: Mostrar tabla de reservas

== Actualizar Estado de Reserva ==

A -> AB: Selecciona reserva
AB -> SC: Obtener detalles de reserva
SC -> DB: SELECT booking con relaciones
DB --> SC: Datos completos de reserva
SC --> AB: Información de reserva
AB --> A: Mostrar detalles

A -> AB: Cambia estado\n(pendiente/confirmada/cancelada/completada)
A -> AB: Click "Actualizar Estado"

AB -> SC: UPDATE bookings\nSET status = ...
SC -> DB: Actualizar estado
DB --> SC: Estado actualizado
SC --> AB: Confirmación

alt Estado = "cancelada"
    AB -> SC: UPDATE bookings\nSET payment_status = 'reembolsado'
    SC -> DB: Actualizar estado de pago
    DB --> SC: Actualizado
end

AB --> A: Mostrar confirmación
AB -> AB: Actualizar lista de reservas

== Filtrar y Buscar Reservas ==

A -> AB: Aplica filtros\n(estado, fecha, usuario)
AB -> SC: SELECT bookings\nWHERE condiciones
SC -> DB: Consulta con filtros
DB --> SC: Reservas filtradas
SC --> AB: Resultados
AB --> A: Mostrar reservas filtradas

@enduml
```

### 6. Ver Mis Reservas (Usuario Viajero)

```plantuml
@startuml Ver_Mis_Reservas

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Usuario\nViajero" as U
participant "Página\nReservations" as R
participant "AuthContext" as AC
participant "Supabase Client" as SC
participant "Base de Datos" as DB

== Ver Mis Reservas ==

U -> R: Accede a /reservations
R -> AC: Verificar autenticación
AC --> R: Usuario autenticado

R -> SC: Obtener reservas del usuario
SC -> DB: SELECT bookings\nWHERE user_id = current_user\nJOIN destinations, accommodations
DB --> SC: Reservas del usuario
SC --> R: Lista de reservas
R --> U: Mostrar mis reservas

== Ver Detalle de Reserva ==

U -> R: Click en una reserva
R -> SC: Obtener detalles completos
SC -> DB: SELECT booking con todas las relaciones\n(destination, accommodation, transport, activities)
DB --> SC: Datos completos
SC --> R: Información detallada
R --> U: Mostrar detalles de reserva

== Cancelar Reserva ==

U -> R: Click "Cancelar Reserva"
R -> R: Confirmar cancelación
U -> R: Confirma cancelación

R -> SC: UPDATE bookings\nSET status = 'cancelada'
SC -> DB: Actualizar estado
DB --> SC: Reserva cancelada
SC --> R: Confirmación
R --> U: Mostrar mensaje de cancelación
R -> R: Actualizar lista de reservas

@enduml
```

### 7. Dejar Reseña

```plantuml
@startuml Dejar_Resena

left to right direction
skinparam sequenceMessageAlign center
skinparam roundcorner 20
skinparam maxmessagesize 60

actor "Usuario\nViajero" as U
participant "Página\nReservations" as R
participant "Supabase Client" as SC
participant "Base de Datos" as DB

== Dejar Reseña ==

U -> R: Accede a reserva completada
R -> SC: Verificar si puede dejar reseña
SC -> DB: SELECT booking\nWHERE status = 'completada'
DB --> SC: Reserva completada
SC --> R: Puede dejar reseña

U -> R: Click "Dejar Reseña"
U -> R: Ingresa calificación (1-5 estrellas)
U -> R: Escribe comentario
U -> R: Selecciona destino a calificar
U -> R: Click "Enviar Reseña"

R -> R: Validar datos de reseña
alt Datos válidos
    R -> SC: INSERT INTO reviews\n(user_id, destination_id, rating, comment)
    SC -> DB: Crear reseña
    DB --> SC: Reseña creada
    SC --> R: Confirmación
    R --> U: Mostrar mensaje de éxito
    R -> R: Actualizar vista de reseñas
else Datos inválidos
    R --> U: Mostrar error de validación
end

@enduml
```


