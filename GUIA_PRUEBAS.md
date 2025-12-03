# 🧪 Guía de Pruebas - TuristApp

## 📋 Pasos para Probar la Aplicación

### 1. Aplicar el Esquema de Base de Datos

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. Navega a **SQL Editor** (menú lateral izquierdo)
3. Haz clic en **New Query**
4. Abre el archivo `supabase/schema.sql` desde tu proyecto
5. Copia TODO el contenido del archivo
6. Pégalo en el SQL Editor de Supabase
7. Haz clic en **Run** (o presiona Ctrl+Enter)
8. Espera a que se ejecute completamente (debería mostrar "Success")

### 2. Verificar Variables de Entorno

Asegúrate de que tu archivo `.env` tenga las siguientes variables:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

**Obtener estas variables:**
1. En Supabase Dashboard, ve a **Settings** → **API**
2. Copia la **URL** del proyecto
3. Copia la **anon/public** key

### 3. Instalar Dependencias

```bash
npm install
```

### 4. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

La aplicación debería abrirse en `http://localhost:8080`

### 5. Crear un Usuario Administrador

#### Opción A: Desde la Aplicación
1. Regístrate normalmente en la aplicación
2. Ve a Supabase Dashboard → **SQL Editor**
3. Ejecuta este SQL (reemplaza `USER_EMAIL` con el email que usaste):

```sql
-- Obtener el ID del usuario por email
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users 
  WHERE email = 'USER_EMAIL@ejemplo.com'
);

-- Si no existe el rol, insertarlo
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'USER_EMAIL@ejemplo.com'
ON CONFLICT (user_id, role) DO UPDATE SET role = 'admin';
```

#### Opción B: Directamente en SQL
```sql
-- Primero crea el usuario en auth.users (o regístrate en la app)
-- Luego ejecuta esto con el UUID del usuario:
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = 'UUID_DEL_USUARIO';
```

### 6. Datos de Prueba (Opcional)

Para probar rápidamente, puedes insertar datos de ejemplo:

```sql
-- Insertar un destino de prueba
INSERT INTO public.destinations (name, description, country, city, is_featured, is_active)
VALUES (
  'Cancún, México',
  'Hermosas playas de arena blanca y aguas turquesas en el Caribe mexicano.',
  'México',
  'Cancún',
  true,
  true
);

-- Obtener el ID del destino insertado y usarlo para:
-- - Crear hospedajes
-- - Crear transportes
-- - Crear actividades
-- - Crear paquetes
```

## 🧪 Escenarios de Prueba

### Escenario 1: Usuario Viajero

1. **Registro:**
   - Ve a `/register`
   - Completa el formulario
   - Verifica validaciones (email inválido, contraseña corta, etc.)
   - Regístrate exitosamente

2. **Login:**
   - Ve a `/login`
   - Inicia sesión con tus credenciales
   - Deberías ser redirigido a `/destinations`

3. **Explorar Destinos:**
   - Ve a `/destinations`
   - Usa la búsqueda
   - Prueba los filtros (país, calificación, ordenamiento)
   - Haz clic en un destino para ver detalles

4. **Personalizar Paquete:**
   - En el detalle del destino, haz clic en "Personalizar Paquete"
   - Selecciona fechas (valida que no puedas seleccionar fechas pasadas)
   - Selecciona número de viajeros (valida que no acepte 0 o números negativos)
   - Selecciona hospedaje
   - Selecciona transporte (opcional)
   - Selecciona actividades (múltiples)
   - Verifica que el precio se calcula correctamente
   - Agrega al carrito

5. **Carrito y Checkout:**
   - Ve a `/cart`
   - Verifica el resumen
   - Haz clic en "Proceder al Pago"
   - Completa el formulario de pago (simulado)
   - Confirma la reserva
   - Verifica que recibes el mensaje de confirmación

6. **Historial de Reservas:**
   - Ve a `/reservations`
   - Verifica que aparece tu reserva
   - Prueba dejar una reseña (solo si la reserva está "completada")

### Escenario 2: Administrador

1. **Login como Admin:**
   - Inicia sesión con un usuario que tenga rol `admin`
   - Deberías ver el botón "Panel Admin" en el navbar

2. **Dashboard:**
   - Ve a `/admin`
   - Verifica que se muestran las estadísticas

3. **Gestión de Destinos:**
   - Ve a `/admin/destinations`
   - Crea un nuevo destino
   - Edita un destino existente
   - Desactiva un destino
   - Verifica validaciones del formulario

4. **Gestión de Paquetes:**
   - Ve a `/admin/packages`
   - Crea un nuevo paquete
   - Asocia con un destino
   - Edita y elimina paquetes

5. **Gestión de Proveedores:**
   - Ve a `/admin/providers`
   - Crea proveedores de diferentes tipos
   - Edita y elimina proveedores

6. **Gestión de Hospedajes:**
   - Ve a `/admin/accommodations`
   - Crea un hospedaje
   - Prueba el toggle de disponibilidad
   - Agrega amenidades

7. **Gestión de Transportes:**
   - Ve a `/admin/transports`
   - Crea diferentes tipos de transporte
   - Prueba el toggle de disponibilidad

8. **Gestión de Actividades:**
   - Ve a `/admin/activities`
   - Crea actividades de diferentes tipos
   - Prueba el toggle de disponibilidad

9. **Ver Reseñas:**
   - Ve a `/admin/reviews`
   - Verifica que se muestran las reseñas de usuarios

10. **Gestión de Usuarios:**
    - Ve a `/admin/users`
    - Cambia roles de usuarios
    - Verifica que los cambios se reflejan

## 🔍 Verificaciones Importantes

### Validaciones
- ✅ Email inválido no se acepta
- ✅ Contraseña corta muestra error
- ✅ Fechas pasadas no se pueden seleccionar
- ✅ Fecha fin debe ser después de fecha inicio
- ✅ Número de viajeros entre 1 y 50
- ✅ Precios no pueden ser negativos

### Funcionalidades
- ✅ Búsqueda de destinos funciona
- ✅ Filtros se aplican correctamente
- ✅ Cálculo de precios es correcto
- ✅ Carrito mantiene los items
- ✅ Reservas se crean en la base de datos
- ✅ Emails se "envían" (se loguean en consola)
- ✅ Toggle de disponibilidad funciona
- ✅ CRUD completo en admin funciona

### Seguridad
- ✅ Rutas protegidas requieren autenticación
- ✅ Rutas de admin requieren rol admin
- ✅ Usuarios solo ven sus propias reservas

## 🐛 Solución de Problemas

### Error: "supabaseKey is required"
- Verifica que el archivo `.env` existe y tiene las variables correctas
- Reinicia el servidor después de crear/modificar `.env`

### Error: "Invalid hook call"
- Limpia el caché: `rm -rf node_modules/.vite`
- Reinicia el servidor

### No puedo acceder al panel admin
- Verifica que tu usuario tenga el rol `admin` en la tabla `user_roles`
- Cierra sesión y vuelve a iniciar sesión

### No aparecen destinos
- Verifica que hay destinos en la base de datos con `is_active = true`
- Crea destinos desde el panel admin

### Las validaciones no funcionan
- Verifica que el navegador tenga JavaScript habilitado
- Revisa la consola del navegador para errores

## 📝 Notas

- El sistema de email está **simulado** (se loguea en consola)
- Para producción, integra con un servicio real de email
- Las imágenes usan URLs, asegúrate de usar URLs válidas o placeholders
- Todas las validaciones están implementadas según las clases de equivalencia

## 🎯 Próximos Pasos

1. Aplicar el esquema SQL
2. Configurar variables de entorno
3. Crear un usuario admin
4. Crear algunos destinos desde el panel admin
5. Crear hospedajes, transportes y actividades
6. Probar el flujo completo como usuario viajero

¡Listo para probar! 🚀



