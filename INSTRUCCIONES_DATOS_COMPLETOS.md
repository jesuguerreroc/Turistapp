# 📦 Instrucciones para Cargar Datos Completos

## 🎯 Resumen de Datos

El archivo `supabase/seed-data-completo.sql` incluye:

- ✅ **15 Destinos** (Cancún, París, Tokio, Machu Picchu, Santorini, Barcelona, Nueva York, Roma, Bali, Dubái, Londres, Río de Janeiro, Sídney, Marrakech, Praga)
- ✅ **20 Proveedores** (8 hospedaje, 8 transporte, 4 actividad)
- ✅ **30 Hospedajes** (hoteles, apartamentos, hostales, resorts, riads)
- ✅ **25 Transportes** (aviones, autos privados, trenes, taxis, metros)
- ✅ **40 Actividades** (aventura, cultural, gastronómico, recreativo, deportivo)
- ✅ **12 Paquetes** (paquetes personalizables para diferentes destinos)

## 🚀 Pasos para Cargar los Datos

### Paso 1: Aplicar el Esquema Base

Si aún no lo has hecho:

1. Ve a [Supabase Dashboard](https://app.supabase.com)
2. **SQL Editor** → **New Query**
3. Abre `supabase/schema.sql`
4. Copia TODO el contenido
5. Pégalo en SQL Editor
6. Ejecuta (Run o Ctrl+Enter)
7. Espera el mensaje "Success"

### Paso 2: Cargar Datos Completos

1. En Supabase SQL Editor, haz clic en **New Query**
2. Abre el archivo `supabase/seed-data-completo.sql`
3. Copia TODO el contenido
4. Pégalo en SQL Editor
5. Ejecuta (Run o Ctrl+Enter)
6. Espera a que termine (puede tardar unos segundos)

### Paso 3: Verificar que se Cargaron los Datos

Ejecuta esta consulta para verificar:

```sql
SELECT 
    (SELECT COUNT(*) FROM public.destinations) as destinos,
    (SELECT COUNT(*) FROM public.providers) as proveedores,
    (SELECT COUNT(*) FROM public.accommodations) as hospedajes,
    (SELECT COUNT(*) FROM public.transports) as transportes,
    (SELECT COUNT(*) FROM public.activities) as actividades,
    (SELECT COUNT(*) FROM public.packages) as paquetes;
```

Deberías ver:
- destinos: **15**
- proveedores: **20**
- hospedajes: **30**
- transportes: **25**
- actividades: **40**
- paquetes: **12**

## 👥 Crear Usuarios de Prueba

### Opción A: Crear Usuarios Manualmente (Recomendado)

1. Abre la aplicación en `http://localhost:8080`
2. Regístrate con estos emails (uno por uno):
   - `juan.perez@test.com`
   - `maria.garcia@test.com`
   - `carlos.rodriguez@test.com`
   - `ana.martinez@test.com`
   - `luis.hernandez@test.com`
   - `laura.sanchez@test.com`
   - `roberto.lopez@test.com`
   - `carmen.torres@test.com`
   - `fernando.ramirez@test.com`
   - `patricia.flores@test.com`

3. Usa contraseñas simples como: `test123456` (para pruebas)

4. Después de registrar todos, ejecuta `supabase/usuarios-prueba.sql` para actualizar sus perfiles

### Opción B: Ver Usuarios Existentes

Si ya tienes usuarios registrados, ejecuta:

```sql
SELECT 
    u.email,
    p.full_name,
    ur.role,
    u.created_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
ORDER BY u.created_at DESC;
```

## 🎨 Datos Incluidos por Destino

### Cancún (México)
- 3 hospedajes
- 3 transportes
- 5 actividades
- 2 paquetes

### París (Francia)
- 3 hospedajes
- 4 transportes
- 5 actividades
- 2 paquetes

### Tokio (Japón)
- 3 hospedajes
- 3 transportes
- 5 actividades
- 2 paquetes

### Otros Destinos
- Cada uno tiene al menos 1-2 hospedajes
- Transportes variados
- Actividades características
- Algunos tienen paquetes

## 🔍 Explorar los Datos

### Ver Destinos
```sql
SELECT name, city, country, is_featured 
FROM public.destinations 
ORDER BY is_featured DESC, name;
```

### Ver Hospedajes por Destino
```sql
SELECT 
    d.name as destino,
    a.name as hospedaje,
    a.type,
    a.price_per_night,
    a.capacity
FROM public.accommodations a
JOIN public.destinations d ON a.destination_id = d.id
ORDER BY d.name, a.price_per_night;
```

### Ver Actividades por Tipo
```sql
SELECT 
    type,
    COUNT(*) as cantidad,
    AVG(price) as precio_promedio
FROM public.activities
GROUP BY type
ORDER BY cantidad DESC;
```

### Ver Paquetes Disponibles
```sql
SELECT 
    d.name as destino,
    p.name as paquete,
    p.duration_days,
    p.base_price,
    p.is_customizable
FROM public.packages p
JOIN public.destinations d ON p.destination_id = d.id
WHERE p.is_active = true
ORDER BY p.base_price;
```

## ⚠️ Notas Importantes

1. **Si ejecutas el script dos veces**: No habrá duplicados gracias a `ON CONFLICT DO NOTHING`

2. **Si quieres empezar de cero**: 
   ```sql
   -- CUIDADO: Esto borra TODOS los datos
   TRUNCATE TABLE public.booking_activities CASCADE;
   TRUNCATE TABLE public.reviews CASCADE;
   TRUNCATE TABLE public.bookings CASCADE;
   TRUNCATE TABLE public.packages CASCADE;
   TRUNCATE TABLE public.activities CASCADE;
   TRUNCATE TABLE public.transports CASCADE;
   TRUNCATE TABLE public.accommodations CASCADE;
   TRUNCATE TABLE public.providers CASCADE;
   TRUNCATE TABLE public.destinations CASCADE;
   ```
   Luego ejecuta `seed-data-completo.sql` de nuevo

3. **Imágenes**: Los destinos usan URLs de Unsplash. Si alguna no carga, puedes cambiarla desde el panel admin

4. **Precios**: Todos los precios están en USD. Puedes ajustarlos según necesites

## ✅ Checklist

- [ ] Esquema SQL aplicado
- [ ] Datos completos cargados
- [ ] Verificación de conteos ejecutada
- [ ] Usuarios de prueba creados (opcional)
- [ ] Datos visibles en la aplicación

## 🎉 ¡Listo!

Ahora tu aplicación tiene suficientes datos para:
- Probar búsquedas y filtros
- Personalizar paquetes
- Hacer reservas
- Probar todas las funcionalidades
- Demostrar la aplicación con datos realistas

¡Disfruta probando TuristApp! 🚀



