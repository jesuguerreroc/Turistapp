# 📚 Documentación Completa - TuristApp

## 📋 Tabla de Contenidos

1. [Descripción General](#descripción-general)
2. [Arquitectura y Tecnologías](#arquitectura-y-tecnologías)
3. [Funcionalidades por Tipo de Usuario](#funcionalidades-por-tipo-de-usuario)
4. [Estructura de Base de Datos](#estructura-de-base-de-datos)
5. [Páginas y Componentes](#páginas-y-componentes)
6. [Flujos de Usuario Principales](#flujos-de-usuario-principales)
7. [Sistema de Autenticación](#sistema-de-autenticación)
8. [Sistema de Reservas](#sistema-de-reservas)
9. [Panel de Administración](#panel-de-administración)
10. [Seguridad](#seguridad)
11. [Testing](#testing)
12. [Despliegue](#despliegue)

---

## 📖 Descripción General

**TuristApp** es una plataforma web completa de turismo que permite a los usuarios descubrir destinos increíbles, personalizar paquetes turísticos y realizar reservas de forma segura y sencilla. La aplicación está diseñada para ofrecer una experiencia de usuario fluida tanto para viajeros como para administradores.

### Objetivo Principal

Facilitar la planificación y reserva de viajes personalizados, permitiendo a los usuarios:
- Explorar destinos turísticos
- Personalizar paquetes con alojamiento, transporte y actividades
- Realizar reservas de forma segura
- Gestionar sus reservas y dejar reseñas
- Administrar todo el contenido desde un panel administrativo

### Características Clave

- ✈️ **Exploración de Destinos**: Catálogo completo de destinos con información detallada
- 🎨 **Personalización de Paquetes**: Crea tu viaje ideal seleccionando alojamiento, transporte y actividades
- 🛒 **Carrito de Compras**: Sistema de carrito para gestionar múltiples reservas
- 💳 **Procesamiento de Pagos**: Sistema de checkout y confirmación de reservas
- ⭐ **Sistema de Reseñas**: Los usuarios pueden calificar y comentar sus experiencias
- 👨‍💼 **Panel Administrativo**: Gestión completa de contenido y operaciones
- 🔒 **Seguridad Robusta**: Autenticación segura y políticas de acceso granular

---

## 🏗️ Arquitectura y Tecnologías

### Stack Tecnológico

#### Frontend
- **React 18.3.1**: Biblioteca de JavaScript para construir interfaces de usuario
- **TypeScript 5.8.3**: Superset de JavaScript con tipado estático
- **Vite 5.4.19**: Herramienta de construcción rápida y moderna
- **React Router DOM 6.30.1**: Enrutamiento del lado del cliente
- **TanStack Query 5.83.0**: Gestión de estado del servidor y caché
- **Framer Motion 12.23.24**: Biblioteca de animaciones
- **Tailwind CSS 3.4.17**: Framework de CSS utility-first
- **shadcn/ui**: Componentes de UI accesibles y personalizables

#### Backend y Base de Datos
- **Supabase 2.84.0**: Backend como servicio (BaaS)
  - Autenticación de usuarios
  - Base de datos PostgreSQL
  - Row Level Security (RLS)
  - Almacenamiento de archivos
  - Funciones y triggers

#### Herramientas de Desarrollo
- **Vitest 2.1.8**: Framework de testing
- **Testing Library**: Utilidades para testing de componentes
- **ESLint**: Linter para mantener calidad de código
- **K6**: Testing de rendimiento y carga

### Estructura del Proyecto

```
turistapp/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── ui/             # Componentes de shadcn/ui
│   │   ├── AuthModal.tsx   # Modal de autenticación
│   │   ├── DestinationCard.tsx
│   │   ├── Navbar.tsx
│   │   └── ...
│   ├── contexts/           # Contextos de React
│   │   ├── AuthContext.tsx # Gestión de autenticación
│   │   └── CartContext.tsx # Gestión del carrito
│   ├── pages/              # Páginas de la aplicación
│   │   ├── admin/         # Panel administrativo
│   │   ├── Index.tsx      # Página principal
│   │   ├── Destinations.tsx
│   │   ├── CustomizePackage.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   └── ...
│   ├── lib/               # Utilidades y helpers
│   │   ├── supabase-helpers.ts
│   │   ├── validations.ts
│   │   └── email-service.ts
│   ├── integrations/      # Integraciones externas
│   │   └── supabase/
│   └── hooks/              # Custom hooks
├── supabase/
│   ├── schema.sql         # Esquema de base de datos
│   ├── seed-data.sql      # Datos de prueba
│   └── config.toml        # Configuración de Supabase
├── tests/                 # Tests
│   ├── unit/             # Tests unitarios
│   ├── integration/     # Tests de integración
│   └── performance/      # Tests de rendimiento
└── public/               # Archivos estáticos
```

---

## 👥 Funcionalidades por Tipo de Usuario

### 👤 Usuario Visitante (No Autenticado)

Los usuarios no autenticados pueden:

- ✅ **Explorar Destinos**
  - Ver lista completa de destinos disponibles
  - Ver destinos destacados en la página principal
  - Buscar y filtrar destinos
  - Ver detalles completos de cada destino

- ✅ **Ver Información**
  - Ver alojamientos disponibles por destino
  - Ver opciones de transporte
  - Ver actividades disponibles
  - Leer reseñas de otros usuarios
  - Ver información "Acerca de" de la plataforma

- ❌ **Limitaciones**
  - No pueden personalizar paquetes
  - No pueden agregar items al carrito
  - No pueden realizar reservas
  - No pueden dejar reseñas

### 🧳 Usuario Registrado (Viajero)

Los usuarios autenticados tienen acceso completo a todas las funcionalidades de viajero:

#### Gestión de Perfil
- Registrarse con email y contraseña
- Iniciar y cerrar sesión
- Ver y editar su perfil
- Actualizar información personal

#### Exploración y Búsqueda
- Todas las funcionalidades de visitante
- Acceso a información detallada de destinos

#### Personalización de Paquetes
- Seleccionar destino
- Elegir fechas de viaje (fecha inicio y fin)
- Seleccionar número de viajeros
- Elegir alojamiento (hotel, hostal, apartamento, resort, cabaña)
- Seleccionar transporte (opcional): avión, bus, tren, auto privado, taxi, ferry
- Agregar actividades (opcional): aventura, cultural, gastronómico, recreativo, deportivo
- Ver cálculo automático del precio total
- Agregar paquete personalizado al carrito

#### Carrito de Compras
- Ver todos los items agregados
- Ver resumen de precios
- Modificar cantidad de items
- Eliminar items del carrito
- Proceder al checkout

#### Reservas
- Realizar checkout y procesar pago
- Ver confirmación de reserva
- Recibir email de confirmación
- Ver historial de reservas
- Ver detalles de cada reserva
- Cancelar reservas (cuando esté disponible)

#### Reseñas
- Dejar reseñas para reservas completadas
- Calificar con estrellas (1-5)
- Escribir comentarios
- Ver sus propias reseñas

### 👨‍💼 Administrador

Los administradores tienen acceso completo al panel administrativo:

#### Dashboard
- Ver estadísticas generales:
  - Total de usuarios
  - Total de destinos
  - Total de paquetes
  - Total de proveedores
  - Total de reservas
  - Total de reseñas
- Acceso rápido a todas las secciones de gestión

#### Gestión de Usuarios
- Ver lista de todos los usuarios
- Ver perfiles de usuarios
- Asignar roles (admin, viajero)
- Gestionar permisos

#### Gestión de Destinos
- Crear nuevos destinos
- Editar destinos existentes
- Eliminar destinos
- Marcar destinos como destacados
- Activar/desactivar destinos
- Campos: nombre, descripción, país, ciudad, imagen

#### Gestión de Proveedores
- Crear proveedores (hospedaje, transporte, actividad)
- Editar información de proveedores
- Eliminar proveedores
- Activar/desactivar proveedores
- Campos: nombre, tipo, email, teléfono, dirección, descripción

#### Gestión de Alojamientos
- Crear alojamientos asociados a destinos
- Editar alojamientos
- Eliminar alojamientos
- Asociar con proveedores
- Gestionar disponibilidad
- Campos: nombre, tipo, descripción, precio por noche, capacidad, amenidades, imagen

#### Gestión de Transportes
- Crear transportes asociados a destinos
- Editar transportes
- Eliminar transportes
- Asociar con proveedores
- Gestionar disponibilidad
- Campos: nombre, tipo, descripción, precio, capacidad

#### Gestión de Actividades
- Crear actividades asociadas a destinos
- Editar actividades
- Eliminar actividades
- Asociar con proveedores
- Gestionar disponibilidad
- Campos: nombre, tipo, descripción, duración, precio, capacidad

#### Gestión de Paquetes
- Crear paquetes predefinidos
- Editar paquetes
- Eliminar paquetes
- Marcar como personalizables o no
- Activar/desactivar paquetes
- Campos: nombre, descripción, duración, precio base

#### Gestión de Reservas
- Ver todas las reservas del sistema
- Filtrar reservas por estado, fecha, usuario
- Ver detalles completos de cada reserva
- Actualizar estado de reservas:
  - Pendiente
  - Confirmada
  - Cancelada
  - Completada
- Actualizar estado de pago:
  - Pendiente
  - Pagado
  - Reembolsado
- Ver historial de cambios

#### Gestión de Reseñas
- Ver todas las reseñas
- Aprobar/rechazar reseñas
- Eliminar reseñas inapropiadas
- Moderar contenido

---

## 🗄️ Estructura de Base de Datos

### Tablas Principales

#### 1. `profiles`
Almacena información de perfil de usuarios.

```sql
- id (UUID, PK, FK a auth.users)
- full_name (TEXT)
- email (TEXT)
- phone (TEXT, opcional)
- avatar_url (TEXT, opcional)
- created_at, updated_at
```

#### 2. `user_roles`
Gestiona roles de usuarios (admin, viajero).

```sql
- id (UUID, PK)
- user_id (UUID, FK a profiles)
- role (ENUM: 'admin', 'viajero')
- created_at
```

#### 3. `destinations`
Catálogo de destinos turísticos.

```sql
- id (UUID, PK)
- name (TEXT)
- description (TEXT)
- country (TEXT)
- city (TEXT)
- image_url (TEXT, opcional)
- is_featured (BOOLEAN)
- is_active (BOOLEAN)
- created_at, updated_at
```

#### 4. `providers`
Proveedores de servicios (hospedaje, transporte, actividades).

```sql
- id (UUID, PK)
- name (TEXT)
- type (TEXT: 'hospedaje', 'transporte', 'actividad')
- contact_email (TEXT, opcional)
- contact_phone (TEXT, opcional)
- address (TEXT, opcional)
- description (TEXT, opcional)
- is_active (BOOLEAN)
- created_at, updated_at
```

#### 5. `accommodations`
Alojamientos disponibles por destino.

```sql
- id (UUID, PK)
- destination_id (UUID, FK)
- provider_id (UUID, FK, opcional)
- name (TEXT)
- type (TEXT: 'hotel', 'hostal', 'apartamento', 'resort', 'cabaña')
- description (TEXT, opcional)
- price_per_night (DECIMAL)
- capacity (INTEGER)
- amenities (TEXT[])
- image_url (TEXT, opcional)
- is_available (BOOLEAN)
- created_at, updated_at
```

#### 6. `transports`
Opciones de transporte por destino.

```sql
- id (UUID, PK)
- destination_id (UUID, FK)
- provider_id (UUID, FK, opcional)
- name (TEXT)
- type (TEXT: 'avión', 'bus', 'tren', 'auto privado', 'taxi', 'ferry')
- description (TEXT, opcional)
- price (DECIMAL)
- capacity (INTEGER)
- is_available (BOOLEAN)
- created_at, updated_at
```

#### 7. `activities`
Actividades disponibles por destino.

```sql
- id (UUID, PK)
- destination_id (UUID, FK)
- provider_id (UUID, FK, opcional)
- name (TEXT)
- type (TEXT: 'aventura', 'cultural', 'gastronómico', 'recreativo', 'deportivo')
- description (TEXT, opcional)
- duration_hours (DECIMAL, opcional)
- price (DECIMAL)
- capacity (INTEGER)
- is_available (BOOLEAN)
- created_at, updated_at
```

#### 8. `packages`
Paquetes turísticos predefinidos.

```sql
- id (UUID, PK)
- destination_id (UUID, FK)
- name (TEXT)
- description (TEXT, opcional)
- duration_days (INTEGER)
- base_price (DECIMAL)
- is_customizable (BOOLEAN)
- is_active (BOOLEAN)
- created_at, updated_at
```

#### 9. `bookings`
Reservas realizadas por usuarios.

```sql
- id (UUID, PK)
- user_id (UUID, FK a profiles)
- destination_id (UUID, FK)
- package_id (UUID, FK, opcional)
- accommodation_id (UUID, FK, opcional)
- transport_id (UUID, FK, opcional)
- start_date (DATE)
- end_date (DATE)
- num_travelers (INTEGER)
- total_price (DECIMAL)
- status (TEXT: 'pendiente', 'confirmada', 'cancelada', 'completada')
- payment_status (TEXT: 'pendiente', 'pagado', 'reembolsado')
- special_requests (TEXT, opcional)
- created_at, updated_at
```

#### 10. `booking_activities`
Relación muchos-a-muchos entre reservas y actividades.

```sql
- id (UUID, PK)
- booking_id (UUID, FK)
- activity_id (UUID, FK)
- quantity (INTEGER)
- created_at
```

#### 11. `reviews`
Reseñas de usuarios sobre destinos.

```sql
- id (UUID, PK)
- user_id (UUID, FK a profiles)
- booking_id (UUID, FK)
- destination_id (UUID, FK)
- rating (INTEGER, 1-5)
- comment (TEXT, opcional)
- created_at, updated_at
```

### Funciones y Triggers

#### Funciones Personalizadas
- `handle_new_user()`: Crea perfil y asigna rol por defecto al registrarse
- `has_role()`: Verifica si un usuario tiene un rol específico
- `update_updated_at_column()`: Actualiza automáticamente el campo `updated_at`

#### Triggers
- `on_auth_user_created`: Se ejecuta al crear un nuevo usuario en auth.users
- Triggers de `updated_at` en todas las tablas principales

### Row Level Security (RLS)

Todas las tablas tienen políticas RLS habilitadas:

- **Lectura Pública**: Destinos, alojamientos, transportes y actividades activos son visibles para todos
- **Escritura Autenticada**: Solo usuarios autenticados pueden crear reservas
- **Propiedad**: Los usuarios solo pueden ver/editar sus propias reservas y perfiles
- **Administración**: Los administradores tienen acceso completo a todas las tablas

---

## 📄 Páginas y Componentes

### Páginas Públicas

#### `/` - Página Principal (Index)
- Hero section con imagen destacada
- Sección de características principales
- Destinos más visitados (basados en reservas reales)
- Destinos destacados (si no hay suficientes reservas)
- Call-to-action para explorar destinos

#### `/destinations` - Catálogo de Destinos
- Lista completa de destinos disponibles
- Filtros y búsqueda
- Tarjetas de destino con información resumida
- Navegación a detalles de destino

#### `/destinations/:id` - Detalle de Destino
- Información completa del destino
- Galería de imágenes
- Lista de alojamientos disponibles
- Opciones de transporte
- Actividades disponibles
- Reseñas de usuarios
- Botón para personalizar paquete

#### `/about` - Acerca de
- Información sobre la plataforma
- Misión y visión
- Características principales

#### `/login` - Inicio de Sesión
- Formulario de login
- Validación de email y contraseña
- Enlaces a registro y recuperación de contraseña

#### `/register` - Registro
- Formulario de registro completo
- Validaciones:
  - Nombre completo
  - Email válido
  - Contraseña segura (mínimo 6 caracteres)
  - Confirmación de contraseña
- Redirección a login después del registro

### Páginas Protegidas (Requieren Autenticación)

#### `/customize-package/:destinationId` - Personalizar Paquete
- Selección de fechas (calendario)
- Selección de número de viajeros
- Elección de alojamiento (radio buttons)
- Selección de transporte (opcional)
- Selección de actividades (checkboxes)
- Cálculo automático de precio
- Resumen del paquete
- Botón para agregar al carrito

#### `/cart` - Carrito de Compras
- Lista de items en el carrito
- Resumen de precios
- Opción de eliminar items
- Botón para proceder al checkout

#### `/checkout` - Proceso de Pago
- Resumen de la reserva
- Campo para solicitudes especiales
- Información del usuario
- Botón de confirmar reserva
- Procesamiento de pago (simulado)
- Envío de email de confirmación
- Redirección a reservas

#### `/reservations` - Mis Reservas
- Lista de todas las reservas del usuario
- Filtros por estado
- Detalles de cada reserva
- Opción de cancelar reservas
- Opción de dejar reseña (para reservas completadas)

### Panel Administrativo (`/admin/*`)

#### `/admin` - Dashboard
- Estadísticas generales
- Accesos rápidos a todas las secciones
- Menú lateral de navegación

#### `/admin/users` - Gestión de Usuarios
- Lista de usuarios
- Búsqueda y filtros
- Asignación de roles
- Edición de perfiles

#### `/admin/destinations` - Gestión de Destinos
- CRUD completo de destinos
- Activar/desactivar destinos
- Marcar como destacados

#### `/admin/providers` - Gestión de Proveedores
- CRUD completo de proveedores
- Filtros por tipo

#### `/admin/accommodations` - Gestión de Alojamientos
- CRUD completo de alojamientos
- Asociación con destinos y proveedores
- Gestión de disponibilidad

#### `/admin/transports` - Gestión de Transportes
- CRUD completo de transportes
- Asociación con destinos y proveedores

#### `/admin/activities` - Gestión de Actividades
- CRUD completo de actividades
- Asociación con destinos y proveedores

#### `/admin/packages` - Gestión de Paquetes
- CRUD completo de paquetes
- Configuración de personalización

#### `/admin/bookings` - Gestión de Reservas
- Lista de todas las reservas
- Filtros avanzados
- Actualización de estados
- Ver detalles completos

#### `/admin/reviews` - Gestión de Reseñas
- Lista de todas las reseñas
- Moderación de contenido
- Aprobar/rechazar reseñas

### Componentes Principales

#### `Navbar`
- Navegación principal
- Menú responsive
- Indicador de autenticación
- Acceso a carrito y perfil

#### `AuthModal`
- Modal reutilizable para login/registro
- Pestañas para cambiar entre login y registro
- Validaciones en tiempo real
- Integración con AuthContext

#### `DestinationCard`
- Tarjeta de destino reutilizable
- Imagen, nombre, descripción
- Rating promedio
- Botón de acción

#### `StarRating`
- Componente de calificación visual
- Muestra estrellas (1-5)
- Solo lectura o editable

#### `ProtectedRoute`
- Componente de ruta protegida
- Verifica autenticación
- Verifica rol de administrador (opcional)
- Redirección a login si no está autenticado

---

## 🔄 Flujos de Usuario Principales

### Flujo 1: Registro e Inicio de Sesión

1. Usuario visita la página
2. Hace clic en "Registrarse" o "Iniciar Sesión"
3. **Si se registra:**
   - Completa formulario (nombre, email, contraseña)
   - Validaciones en tiempo real
   - Se crea cuenta en Supabase Auth
   - Se crea perfil automáticamente
   - Se asigna rol "viajero" por defecto
   - Redirección a login
4. **Si inicia sesión:**
   - Ingresa email y contraseña
   - Validación de credenciales
   - Se obtiene sesión y perfil
   - Se actualiza AuthContext
   - Redirección a página principal

### Flujo 2: Exploración y Personalización de Paquete

1. Usuario explora destinos en `/destinations`
2. Selecciona un destino de interés
3. Ve detalles completos en `/destinations/:id`
4. Hace clic en "Personalizar Paquete"
5. **Si no está autenticado:**
   - Se muestra modal de autenticación
   - Debe registrarse o iniciar sesión
6. **Si está autenticado:**
   - Accede a `/customize-package/:destinationId`
   - Selecciona fechas de viaje
   - Selecciona número de viajeros
   - Elige alojamiento (requerido)
   - Selecciona transporte (opcional)
   - Selecciona actividades (opcional)
   - Ve cálculo de precio en tiempo real
   - Hace clic en "Agregar al Carrito"
   - Se agrega al CartContext
   - Redirección a `/cart`

### Flujo 3: Checkout y Reserva

1. Usuario revisa items en `/cart`
2. Hace clic en "Proceder al Checkout"
3. Accede a `/checkout`
4. Ve resumen completo de la reserva
5. Ingresa solicitudes especiales (opcional)
6. Hace clic en "Confirmar Reserva"
7. **Procesamiento:**
   - Se valida usuario autenticado
   - Se crea registro en `bookings` para cada item
   - Se crean registros en `booking_activities` si hay actividades
   - Se calcula y guarda precio total
   - Se actualiza estado a "confirmada" y pago a "pagado"
8. **Confirmación:**
   - Se obtiene perfil del usuario
   - Se envía email de confirmación
   - Se limpia el carrito
   - Se muestra mensaje de éxito
   - Redirección a `/reservations`

### Flujo 4: Gestión de Reservas

1. Usuario accede a `/reservations`
2. Ve lista de todas sus reservas
3. Puede filtrar por estado
4. Hace clic en una reserva para ver detalles
5. **Para reservas completadas:**
   - Puede dejar una reseña
   - Califica con estrellas (1-5)
   - Escribe comentario
   - Envía reseña
6. **Para reservas activas:**
   - Puede cancelar (si está disponible)
   - Ve detalles completos

### Flujo 5: Administración de Contenido

1. Administrador inicia sesión
2. Accede a `/admin`
3. Ve dashboard con estadísticas
4. Navega a sección deseada (ej: Destinos)
5. **Crear nuevo:**
   - Hace clic en "Crear Nuevo"
   - Completa formulario
   - Guarda
   - Se crea registro en base de datos
6. **Editar existente:**
   - Selecciona item de la lista
   - Hace clic en "Editar"
   - Modifica campos
   - Guarda cambios
7. **Eliminar:**
   - Selecciona item
   - Hace clic en "Eliminar"
   - Confirma eliminación
   - Se elimina de base de datos

---

## 🔐 Sistema de Autenticación

### Autenticación con Supabase

La aplicación utiliza Supabase Auth para gestionar la autenticación de usuarios.

#### Características
- Registro con email y contraseña
- Inicio de sesión seguro
- Gestión de sesiones
- Integración con base de datos

#### AuthContext

El `AuthContext` proporciona:
- Estado de autenticación global
- Funciones de login, logout, registro
- Información del usuario actual
- Verificación de roles
- Refresh automático de autenticación

#### Flujo de Autenticación

1. **Registro:**
   ```typescript
   supabase.auth.signUp({
     email,
     password,
     options: { data: { full_name } }
   })
   ```
   - Crea usuario en `auth.users`
   - Trigger automático crea perfil en `profiles`
   - Trigger asigna rol "viajero" por defecto

2. **Login:**
   ```typescript
   supabase.auth.signInWithPassword({ email, password })
   ```
   - Valida credenciales
   - Crea sesión
   - Obtiene perfil y roles

3. **Logout:**
   ```typescript
   supabase.auth.signOut()
   ```
   - Cierra sesión
   - Limpia estado local

#### Protección de Rutas

El componente `ProtectedRoute`:
- Verifica si el usuario está autenticado
- Opcionalmente verifica rol de administrador
- Redirige a login si no está autenticado
- Muestra contenido si está autorizado

---

## 🎫 Sistema de Reservas

### Proceso de Reserva

#### 1. Personalización
- Usuario selecciona destino
- Elige fechas (validación: fecha fin > fecha inicio)
- Selecciona número de viajeros (mínimo 1)
- Elige alojamiento (requerido)
- Selecciona transporte (opcional)
- Agrega actividades (opcional, múltiples)
- Ve cálculo de precio:
  ```
  Precio = (precio_alojamiento × noches × viajeros) 
         + (precio_transporte × viajeros) 
         + (suma de precios de actividades × viajeros)
  ```

#### 2. Carrito
- Items se almacenan en `CartContext`
- Persistencia en localStorage
- Puede agregar múltiples paquetes
- Puede eliminar items

#### 3. Checkout
- Validación de usuario autenticado
- Resumen de todos los items
- Campo para solicitudes especiales
- Confirmación de reserva

#### 4. Procesamiento
- Se crea registro en `bookings` por cada item
- Se asocian actividades en `booking_activities`
- Se actualiza estado: "confirmada", pago: "pagado"
- Se envía email de confirmación

#### 5. Confirmación
- Mensaje de éxito
- Email con detalles de reserva
- Redirección a `/reservations`

### Estados de Reserva

- **Pendiente**: Reserva creada pero no confirmada
- **Confirmada**: Reserva confirmada y pagada
- **Cancelada**: Reserva cancelada (puede ser reembolsada)
- **Completada**: Viaje completado (permite dejar reseña)

### Estados de Pago

- **Pendiente**: Pago no realizado
- **Pagado**: Pago confirmado
- **Reembolsado**: Pago reembolsado (por cancelación)

---

## 🛠️ Panel de Administración

### Dashboard Principal

El dashboard muestra estadísticas en tiempo real:
- Total de usuarios registrados
- Total de destinos activos
- Total de paquetes
- Total de proveedores
- Total de reservas
- Total de reseñas

### Gestión de Contenido

Cada sección de gestión incluye:

#### Operaciones CRUD
- **Create**: Formularios para crear nuevos registros
- **Read**: Listas con búsqueda y filtros
- **Update**: Edición inline o en modal
- **Delete**: Eliminación con confirmación

#### Características Comunes
- Búsqueda en tiempo real
- Filtros avanzados
- Paginación
- Ordenamiento
- Validaciones de formularios
- Mensajes de confirmación
- Manejo de errores

### Gestión de Reservas (Admin)

Funcionalidades especiales:
- Ver todas las reservas del sistema
- Filtrar por:
  - Estado (pendiente, confirmada, cancelada, completada)
  - Fecha de inicio
  - Usuario
  - Destino
- Actualizar estados manualmente
- Ver detalles completos incluyendo:
  - Información del usuario
  - Detalles del destino
  - Alojamiento seleccionado
  - Transporte seleccionado
  - Actividades incluidas
  - Solicitudes especiales
  - Historial de cambios

---

## 🔒 Seguridad

### Row Level Security (RLS)

Todas las tablas tienen RLS habilitado con políticas específicas:

#### Políticas de Lectura
- **Público**: Destinos, alojamientos, transportes y actividades activos
- **Autenticado**: Usuarios pueden ver sus propias reservas y perfil
- **Admin**: Pueden ver todo

#### Políticas de Escritura
- **Autenticado**: Solo pueden crear sus propias reservas
- **Admin**: Pueden modificar todo
- **Validación**: Los usuarios solo pueden modificar sus propios datos

#### Políticas de Eliminación
- **Usuario**: Solo puede eliminar sus propias reseñas
- **Admin**: Puede eliminar cualquier registro

### Validaciones

#### Frontend
- Validación de email con regex
- Validación de contraseña (mínimo 6 caracteres)
- Validación de fechas (fecha fin > fecha inicio)
- Validación de números (viajeros > 0)
- Validación de campos requeridos

#### Backend
- Constraints en base de datos
- Validación de tipos
- Validación de rangos (ratings 1-5)
- Validación de relaciones (foreign keys)
- Triggers para mantener integridad

### Autenticación y Autorización

- Autenticación mediante Supabase Auth
- Tokens JWT para sesiones
- Verificación de roles en cada operación
- Protección de rutas en frontend
- Políticas RLS en backend

---

## 🧪 Testing

### Tipos de Tests

#### Tests Unitarios
- Funciones de utilidad (`lib/utils.test.ts`)
- Validaciones (`lib/validations.test.ts`)
- Componentes simples (`components/Button.test.tsx`)

#### Tests de Integración
- Flujos de usuario completos
- Integración con Supabase
- Contextos (AuthContext, CartContext)

#### Tests de Componentes
- Renderizado correcto
- Interacciones de usuario
- Estados y props

#### Tests de Rendimiento
- Tests de carga con K6
- Tests de estrés
- Tests de spike

### Scripts de Testing

```bash
npm run test              # Ejecutar tests en modo watch
npm run test:run          # Ejecutar tests una vez
npm run test:coverage     # Tests con cobertura
npm run test:unit         # Solo tests unitarios
npm run test:integration  # Solo tests de integración
npm run test:components   # Solo tests de componentes
```

### Configuración

- **Vitest**: Framework de testing
- **Testing Library**: Utilidades para testing de React
- **jsdom**: Entorno de DOM para tests
- **Mocks**: Mocks de Supabase para tests aislados

---

## 🚀 Despliegue

### Requisitos Previos

- Node.js y npm instalados
- Cuenta de Supabase
- Variables de entorno configuradas

### Configuración de Variables de Entorno

Crear archivo `.env`:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima
```

### Construcción

```bash
# Desarrollo
npm run dev

# Producción
npm run build
```

El directorio `dist/` contiene los archivos listos para desplegar.

### Opciones de Despliegue

#### Vercel
1. Conectar repositorio
2. Configurar variables de entorno
3. Deploy automático

#### Netlify
1. Conectar repositorio
2. Configurar build command: `npm run build`
3. Configurar publish directory: `dist`
4. Agregar variables de entorno

#### GitHub Pages
1. Build del proyecto
2. Subir contenido de `dist/` a branch `gh-pages`

#### AWS S3 + CloudFront
1. Subir contenido de `dist/` a bucket S3
2. Configurar CloudFront para distribución
3. Configurar dominio personalizado

### Base de Datos

La base de datos se despliega automáticamente con Supabase:
1. Ejecutar `schema.sql` en Supabase SQL Editor
2. Ejecutar `seed-data.sql` para datos de prueba (opcional)
3. Configurar políticas RLS
4. Verificar triggers y funciones

---

## 📊 Estadísticas y Métricas

### Métricas Disponibles en Dashboard Admin

- **Usuarios**: Total de usuarios registrados
- **Destinos**: Total de destinos activos
- **Paquetes**: Total de paquetes creados
- **Proveedores**: Total de proveedores registrados
- **Reservas**: Total de reservas realizadas
- **Reseñas**: Total de reseñas publicadas

### Cálculos Automáticos

- Precio total de paquetes personalizados
- Número de noches basado en fechas
- Rating promedio de destinos
- Destinos más visitados (basado en reservas)

---

## 🔄 Integraciones

### Supabase

- **Autenticación**: Gestión completa de usuarios
- **Base de Datos**: PostgreSQL con RLS
- **Storage**: Almacenamiento de imágenes (futuro)
- **Funciones**: Funciones serverless (futuro)

### Email Service

- Envío de emails de confirmación de reserva
- Plantillas de email personalizadas
- Integración con servicio de email (configurable)

---

## 🎨 Diseño y UX

### Principios de Diseño

- **Responsive**: Diseño mobile-first
- **Accesibilidad**: Componentes accesibles (WCAG)
- **Consistencia**: Sistema de diseño unificado
- **Usabilidad**: Flujos intuitivos y claros

### Componentes UI

- Basado en shadcn/ui
- Componentes accesibles
- Temas personalizables
- Animaciones suaves con Framer Motion

---

## 📝 Notas Adicionales

### Características Futuras Sugeridas

- Sistema de recomendaciones personalizadas
- Wishlist/Favoritos
- Códigos de descuento
- Modificación de reservas
- Chat de soporte
- Integración con mapas
- App móvil (PWA)
- Autenticación de dos factores

### Limitaciones Actuales

- Pago simulado (no integración real de pasarela de pago)
- Sin verificación de email obligatoria
- Sin recuperación de contraseña implementada
- Sin modificación de reservas por usuario
- Sin sistema de notificaciones push

---

## 📞 Soporte y Contribución

### Estructura del Código

- Código organizado por funcionalidad
- Componentes reutilizables
- Hooks personalizados
- Utilidades centralizadas
- Tipos TypeScript bien definidos

### Mejores Prácticas

- TypeScript para type safety
- Validaciones en frontend y backend
- Manejo de errores consistente
- Mensajes de usuario claros
- Código limpio y documentado

---

**TuristApp** - Tu próxima aventura comienza aquí ✈️

