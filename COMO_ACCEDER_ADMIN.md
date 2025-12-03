# 🔐 Cómo Acceder al Panel de Administrador

## Paso 1: Crear tu Cuenta

1. Abre la aplicación en `http://localhost:8080`
2. Haz clic en **"Registrarse"** o ve a `/register`
3. Completa el formulario:
   - Nombre completo (ej: "Juan Pérez")
   - Email (ej: "admin@turistapp.com")
   - Contraseña (mínimo 6 caracteres)
   - Confirma la contraseña
4. Haz clic en **"Crear Cuenta"**

## Paso 2: Convertir tu Usuario en Administrador

### Opción A: Desde Supabase Dashboard (Recomendado)

1. Ve a [Supabase Dashboard](https://app.supabase.com)
2. Selecciona tu proyecto
3. Ve a **SQL Editor** (menú lateral izquierdo)
4. Haz clic en **New Query**
5. Copia y pega este SQL (reemplaza el email con el que te registraste):

```sql
-- Reemplaza 'tu-email@ejemplo.com' con el email que usaste para registrarte
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users 
  WHERE email = 'tu-email@ejemplo.com'
);

-- Si no existe el rol, insertarlo
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'tu-email@ejemplo.com'
ON CONFLICT (user_id, role) DO UPDATE SET role = 'admin';
```

6. Haz clic en **Run** (o presiona Ctrl+Enter)
7. Deberías ver "Success. No rows returned" o similar

### Opción B: Buscar tu ID de Usuario Primero

Si no estás seguro del email, primero busca tu usuario:

```sql
-- Ver todos los usuarios registrados
SELECT id, email, created_at 
FROM auth.users 
ORDER BY created_at DESC;
```

Luego usa el ID directamente:

```sql
-- Reemplaza 'UUID_AQUI' con el ID que obtuviste arriba
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = 'UUID_AQUI';

INSERT INTO public.user_roles (user_id, role)
VALUES ('UUID_AQUI', 'admin')
ON CONFLICT (user_id, role) DO UPDATE SET role = 'admin';
```

## Paso 3: Verificar que Funcionó

1. **Cierra sesión** en la aplicación (si estás logueado)
2. **Vuelve a iniciar sesión** con tu cuenta
3. Deberías ver el botón **"Panel Admin"** en el navbar (arriba a la derecha)
4. Haz clic en **"Panel Admin"** o ve directamente a `/admin`

## Paso 4: Agregar Datos Iniciales

### Opción Rápida: Script SQL con Datos de Ejemplo

1. En Supabase SQL Editor, ejecuta el archivo `supabase/seed-data.sql`
2. Esto creará:
   - 5 destinos de ejemplo
   - 6 proveedores
   - 5 hospedajes
   - 7 transportes
   - 9 actividades
   - 3 paquetes

### Opción Manual: Desde el Panel Admin

1. **Crear Destinos:**
   - Ve a `/admin/destinations`
   - Haz clic en **"Nuevo Destino"**
   - Completa: Nombre, Descripción, País, Ciudad
   - Marca como "Destacado" si quieres
   - Haz clic en **"Crear"**

2. **Crear Proveedores:**
   - Ve a `/admin/providers`
   - Haz clic en **"Nuevo Proveedor"**
   - Completa: Nombre, Tipo (hospedaje/transporte/actividad)
   - Agrega contacto si quieres
   - Haz clic en **"Crear"**

3. **Crear Hospedajes:**
   - Ve a `/admin/accommodations`
   - Haz clic en **"Nuevo Hospedaje"**
   - Selecciona un destino
   - Completa: Nombre, Tipo, Precio por noche, Capacidad
   - Agrega amenidades (WiFi, Piscina, etc.)
   - Haz clic en **"Crear"**

4. **Crear Transportes:**
   - Ve a `/admin/transports`
   - Similar proceso que hospedajes

5. **Crear Actividades:**
   - Ve a `/admin/activities`
   - Similar proceso

## 🎯 Flujo Recomendado para Empezar

1. ✅ Aplicar `schema.sql` en Supabase
2. ✅ Ejecutar `seed-data.sql` para datos de ejemplo (opcional pero recomendado)
3. ✅ Registrarte en la app
4. ✅ Convertir tu usuario en admin (SQL arriba)
5. ✅ Cerrar sesión y volver a iniciar
6. ✅ Acceder a `/admin`
7. ✅ Verificar que los datos de ejemplo aparecen
8. ✅ Crear más datos si quieres
9. ✅ Probar como usuario viajero

## 🔍 Verificar que Eres Admin

Ejecuta esto en SQL Editor para verificar:

```sql
SELECT 
    u.email,
    ur.role,
    p.full_name
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
LEFT JOIN public.profiles p ON u.id = p.id
ORDER BY u.created_at DESC;
```

Deberías ver tu email con `role = 'admin'`

## ⚠️ Si No Funciona

1. **Verifica que ejecutaste el SQL correctamente:**
   ```sql
   SELECT * FROM public.user_roles WHERE role = 'admin';
   ```
   Deberías ver al menos una fila con tu user_id

2. **Cierra sesión completamente:**
   - Haz clic en tu nombre → "Cerrar Sesión"
   - O borra las cookies del navegador

3. **Vuelve a iniciar sesión**

4. **Verifica en la consola del navegador (F12):**
   - No debería haber errores
   - Deberías ver que se carga tu perfil

## 📝 Nota Importante

- Solo los usuarios con `role = 'admin'` pueden acceder a `/admin`
- Los usuarios normales tienen `role = 'viajero'` por defecto
- Puedes tener múltiples administradores

¡Listo! Ahora puedes gestionar todos los datos desde el panel admin. 🎉



