# 🚀 Cómo Probar TuristApp

## ⚡ Inicio Rápido

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea o verifica el archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

**Obtener las credenciales:**
1. Ve a [Supabase Dashboard](https://app.supabase.com)
2. Selecciona tu proyecto
3. Ve a **Settings** → **API**
4. Copia la **URL** y la **anon/public key**

### 3. Aplicar Esquema de Base de Datos

1. En Supabase Dashboard, ve a **SQL Editor**
2. Haz clic en **New Query**
3. Abre el archivo `supabase/schema.sql` de tu proyecto
4. Copia TODO el contenido
5. Pégalo en el SQL Editor
6. Haz clic en **Run** (Ctrl+Enter)
7. Espera el mensaje "Success"

### 4. Iniciar la Aplicación

```bash
npm run dev
```

La app se abrirá en: **http://localhost:8080**

---

## 👤 Crear Usuario Administrador

Después de registrarte normalmente en la app:

1. Ve a Supabase Dashboard → **SQL Editor**
2. Ejecuta este SQL (reemplaza el email):

```sql
UPDATE public.user_roles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users 
  WHERE email = 'tu-email@ejemplo.com'
);
```

3. Cierra sesión y vuelve a iniciar sesión
4. Deberías ver el botón "Panel Admin" en el navbar

---

## 📝 Datos de Prueba Rápidos

Ejecuta esto en SQL Editor para crear datos de prueba:

```sql
-- 1. Crear un destino
INSERT INTO public.destinations (name, description, country, city, is_featured, is_active, image_url)
VALUES (
  'Cancún, México',
  'Hermosas playas de arena blanca y aguas turquesas en el Caribe mexicano. Perfecto para relajarse y disfrutar del sol.',
  'México',
  'Cancún',
  true,
  true,
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
)
RETURNING id;

-- 2. Crear un proveedor de hospedaje (usa el ID del destino de arriba)
INSERT INTO public.providers (name, type, contact_email, is_active)
VALUES ('Hotel Paradise Beach', 'hospedaje', 'contacto@hotelparadise.com', true)
RETURNING id;

-- 3. Crear un hospedaje (usa los IDs de destino y proveedor)
INSERT INTO public.accommodations (
  destination_id, 
  provider_id, 
  name, 
  type, 
  description, 
  price_per_night, 
  capacity,
  amenities,
  is_available
)
VALUES (
  'ID_DESTINO_AQUI',  -- Reemplaza con el ID del destino
  'ID_PROVEEDOR_AQUI', -- Reemplaza con el ID del proveedor
  'Hotel Paradise Beach - Habitación Deluxe',
  'hotel',
  'Habitación con vista al mar, cama king size, balcón privado',
  150.00,
  2,
  ARRAY['WiFi', 'Piscina', 'Desayuno', 'Estacionamiento'],
  true
);

-- 4. Crear un transporte
INSERT INTO public.transports (
  destination_id,
  name,
  type,
  description,
  price,
  capacity,
  is_available
)
VALUES (
  'ID_DESTINO_AQUI',  -- Reemplaza con el ID del destino
  'Vuelo Directo',
  'avión',
  'Vuelo directo desde tu ciudad',
  500.00,
  200,
  true
);

-- 5. Crear una actividad
INSERT INTO public.activities (
  destination_id,
  name,
  type,
  description,
  duration_hours,
  price,
  capacity,
  is_available
)
VALUES (
  'ID_DESTINO_AQUI',  -- Reemplaza con el ID del destino
  'Snorkel en Arrecifes',
  'aventura',
  'Explora los arrecifes de coral con equipo profesional',
  3.0,
  75.00,
  10,
  true
);
```

---

## 🧪 Flujo de Prueba Recomendado

### Como Usuario Viajero:

1. ✅ **Registro** → `/register`
2. ✅ **Login** → `/login`
3. ✅ **Explorar Destinos** → `/destinations`
   - Prueba búsqueda
   - Prueba filtros (país, calificación, orden)
4. ✅ **Ver Detalle** → Click en un destino
5. ✅ **Personalizar Paquete** → Click en "Personalizar Paquete"
   - Selecciona fechas
   - Selecciona hospedaje
   - Selecciona transporte
   - Selecciona actividades
   - Verifica cálculo de precio
6. ✅ **Carrito** → `/cart`
7. ✅ **Checkout** → Completa el pago simulado
8. ✅ **Reservas** → `/reservations`
   - Verifica que aparece tu reserva
   - Prueba dejar reseña (si está completada)

### Como Administrador:

1. ✅ **Panel Admin** → `/admin`
   - Verifica estadísticas
2. ✅ **Gestión de Destinos** → `/admin/destinations`
   - Crear, editar, eliminar
3. ✅ **Gestión de Paquetes** → `/admin/packages`
4. ✅ **Gestión de Proveedores** → `/admin/providers`
5. ✅ **Gestión de Hospedajes** → `/admin/accommodations`
   - Toggle de disponibilidad
6. ✅ **Gestión de Transportes** → `/admin/transports`
7. ✅ **Gestión de Actividades** → `/admin/activities`
8. ✅ **Ver Reseñas** → `/admin/reviews`
9. ✅ **Gestión de Usuarios** → `/admin/users`
   - Cambiar roles

---

## 🔍 Verificaciones Importantes

### ✅ Validaciones que Debes Probar:

- Email inválido → Muestra error
- Contraseña < 6 caracteres → Muestra error
- Fechas pasadas → No se pueden seleccionar
- Fecha fin <= fecha inicio → Muestra error
- Viajeros < 1 o > 50 → Muestra error
- Precio negativo → Muestra error

### ✅ Funcionalidades:

- Búsqueda funciona
- Filtros se aplican
- Precios se calculan correctamente
- Carrito mantiene items
- Reservas se guardan
- Toggle de disponibilidad funciona
- CRUD completo funciona

---

## 🐛 Problemas Comunes

### "supabaseKey is required"
- Verifica que `.env` existe y tiene las variables
- Reinicia el servidor: `npm run dev`

### "Invalid hook call"
- Limpia caché: borra `node_modules/.vite`
- Reinicia el servidor

### No puedo acceder a /admin
- Verifica que tu usuario tiene rol `admin` en `user_roles`
- Cierra sesión y vuelve a iniciar

### No aparecen destinos
- Crea destinos desde `/admin/destinations`
- Verifica que `is_active = true`

---

## 📧 Nota sobre Emails

Los emails están **simulados** (se loguean en consola del navegador).

Para ver los logs:
1. Abre las **DevTools** (F12)
2. Ve a la pestaña **Console**
3. Busca mensajes que digan "📧 Email enviado"

Para producción, integra con:
- Supabase Edge Functions + Resend
- SendGrid
- AWS SES
- Nodemailer

---

## ✅ Checklist de Prueba

- [ ] Esquema SQL aplicado en Supabase
- [ ] Variables de entorno configuradas
- [ ] Usuario admin creado
- [ ] Al menos 1 destino creado
- [ ] Al menos 1 hospedaje creado
- [ ] Al menos 1 transporte creado
- [ ] Al menos 1 actividad creada
- [ ] Registro de usuario funciona
- [ ] Login funciona
- [ ] Búsqueda y filtros funcionan
- [ ] Personalización de paquete funciona
- [ ] Carrito funciona
- [ ] Checkout funciona
- [ ] Reservas se guardan
- [ ] Panel admin accesible
- [ ] CRUD completo funciona
- [ ] Toggle de disponibilidad funciona

---

¡Listo para probar! 🎉



