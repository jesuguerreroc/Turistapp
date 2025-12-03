-- =============================================
-- SCRIPT PARA CREAR USUARIOS DE PRUEBA
-- =============================================
-- NOTA: Este script actualiza los perfiles de usuarios que ya existen
-- Primero debes registrar estos usuarios en la aplicación, luego ejecutar este script

-- Opción 1: Si ya tienes usuarios registrados, actualiza sus perfiles
-- Reemplaza los emails con los emails reales de tus usuarios de prueba

UPDATE public.profiles
SET 
    full_name = 'Juan Pérez',
    phone = '+52 55 1234 5678'
WHERE email = 'juan.perez@test.com';

UPDATE public.profiles
SET 
    full_name = 'María García',
    phone = '+52 55 2345 6789'
WHERE email = 'maria.garcia@test.com';

UPDATE public.profiles
SET 
    full_name = 'Carlos Rodríguez',
    phone = '+52 55 3456 7890'
WHERE email = 'carlos.rodriguez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Ana Martínez',
    phone = '+52 55 4567 8901'
WHERE email = 'ana.martinez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Luis Hernández',
    phone = '+52 55 5678 9012'
WHERE email = 'luis.hernandez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Laura Sánchez',
    phone = '+52 55 6789 0123'
WHERE email = 'laura.sanchez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Roberto López',
    phone = '+52 55 7890 1234'
WHERE email = 'roberto.lopez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Carmen Torres',
    phone = '+52 55 8901 2345'
WHERE email = 'carmen.torres@test.com';

UPDATE public.profiles
SET 
    full_name = 'Fernando Ramírez',
    phone = '+52 55 9012 3456'
WHERE email = 'fernando.ramirez@test.com';

UPDATE public.profiles
SET 
    full_name = 'Patricia Flores',
    phone = '+52 55 0123 4567'
WHERE email = 'patricia.flores@test.com';

-- Opción 2: Ver todos los usuarios registrados para obtener sus emails
SELECT 
    u.id,
    u.email,
    u.created_at,
    p.full_name,
    p.phone
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
ORDER BY u.created_at DESC;

-- Opción 3: Asignar roles a usuarios existentes (todos como viajeros por defecto)
-- Si quieres convertir alguno en admin, usa el script de COMO_ACCEDER_ADMIN.md

-- Verificar usuarios y sus roles
SELECT 
    u.email,
    p.full_name,
    ur.role,
    u.created_at
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
ORDER BY u.created_at DESC;



