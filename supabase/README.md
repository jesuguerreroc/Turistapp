# TuristApp - Base de Datos Supabase

## Aplicar el Esquema

Para aplicar el esquema de la base de datos en tu proyecto de Supabase:

### Opción 1: SQL Editor en Supabase Dashboard

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. Navega a **SQL Editor**
3. Crea una nueva consulta
4. Copia y pega el contenido completo de `schema.sql`
5. Ejecuta la consulta

### Opción 2: Migraciones (Recomendado para producción)

Si estás usando Supabase CLI:

```bash
# Crear una nueva migración
supabase migration new turistapp_schema

# Copiar el contenido de schema.sql a la migración creada
# Luego aplicar:
supabase db push
```

## Estructura de la Base de Datos

### Tablas Principales

- **profiles**: Perfiles de usuario
- **user_roles**: Roles de usuario (admin, viajero)
- **destinations**: Destinos turísticos
- **providers**: Proveedores de servicios
- **accommodations**: Opciones de hospedaje
- **transports**: Opciones de transporte
- **activities**: Actividades turísticas
- **packages**: Paquetes turísticos
- **bookings**: Reservas
- **booking_activities**: Actividades incluidas en reservas
- **reviews**: Comentarios y calificaciones

### Seguridad (RLS)

Todas las tablas tienen Row Level Security (RLS) habilitado con políticas que:
- Permiten a los usuarios ver/editar solo sus propios datos
- Permiten a los administradores gestionar todos los datos
- Controlan el acceso según el rol del usuario

### Funciones

- `handle_new_user()`: Crea automáticamente un perfil y asigna rol 'viajero' al registrarse
- `has_role()`: Verifica si un usuario tiene un rol específico
- `update_updated_at_column()`: Actualiza automáticamente el campo `updated_at`

## Crear un Usuario Administrador

Después de aplicar el esquema, para crear un usuario administrador:

```sql
-- 1. Primero, el usuario debe registrarse normalmente en la app
-- 2. Luego, ejecuta esto en SQL Editor (reemplaza USER_ID con el UUID del usuario):

UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = 'USER_ID_HERE';

-- O inserta directamente si no existe:
INSERT INTO public.user_roles (user_id, role)
VALUES ('USER_ID_HERE', 'admin')
ON CONFLICT (user_id, role) DO UPDATE SET role = 'admin';
```

## Verificar que todo funciona

```sql
-- Verificar que las tablas existen
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- Verificar RLS está habilitado
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Verificar políticas RLS
SELECT schemaname, tablename, policyname 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```



