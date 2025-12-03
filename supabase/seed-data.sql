-- =============================================
-- DATOS DE PRUEBA PARA TURISTAPP
-- =============================================
-- Ejecuta este script en Supabase SQL Editor después de aplicar schema.sql

-- 1. Crear Destinos de Ejemplo
INSERT INTO public.destinations (name, description, country, city, is_featured, is_active, image_url) VALUES
('Cancún, México', 'Hermosas playas de arena blanca y aguas turquesas en el Caribe mexicano. Perfecto para relajarse y disfrutar del sol.', 'México', 'Cancún', true, true, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'),
('París, Francia', 'La ciudad del amor y la luz. Descubre la Torre Eiffel, el Louvre y los encantadores cafés parisinos.', 'Francia', 'París', true, true, 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'),
('Tokio, Japón', 'Una mezcla fascinante de tradición y modernidad. Explora templos antiguos y tecnología de vanguardia.', 'Japón', 'Tokio', true, true, 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'),
('Machu Picchu, Perú', 'La ciudadela inca perdida en las montañas. Una de las maravillas del mundo moderno.', 'Perú', 'Cusco', false, true, 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800'),
('Santorini, Grecia', 'Isla griega con casas blancas y cúpulas azules. Atardeceres espectaculares sobre el mar Egeo.', 'Grecia', 'Santorini', true, true, 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800')
ON CONFLICT DO NOTHING;

-- 2. Crear Proveedores de Ejemplo
INSERT INTO public.providers (name, type, contact_email, contact_phone, address, description, is_active) VALUES
('Hotel Paradise Beach', 'hospedaje', 'contacto@hotelparadise.com', '+52 998 123 4567', 'Boulevard Kukulcan, Cancún', 'Cadena hotelera de lujo especializada en resorts todo incluido', true),
('Aerolíneas Turísticas', 'transporte', 'ventas@aeroturisticas.com', '+52 55 1234 5678', 'Aeropuerto Internacional, CDMX', 'Vuelos nacionales e internacionales a destinos turísticos', true),
('Aventuras Extremas', 'actividad', 'info@aventurasextremas.com', '+52 998 987 6543', 'Zona Hotelera, Cancún', 'Tours de aventura y actividades acuáticas', true),
('Hoteles Europeos Premium', 'hospedaje', 'reservas@hoteleseuropeos.com', '+33 1 23 45 67 89', 'Champs-Élysées, París', 'Hoteles boutique en las mejores ubicaciones de Europa', true),
('Transporte Express', 'transporte', 'contacto@transporteexpress.com', '+33 1 98 76 54 32', 'Aeropuerto Charles de Gaulle, París', 'Servicio de transporte privado y compartido', true),
('Cultura y Tradición Tours', 'actividad', 'tours@culturaytradicion.com', '+33 1 11 22 33 44', 'Centro de París', 'Tours culturales y gastronómicos por París', true)
ON CONFLICT DO NOTHING;

-- 3. Obtener IDs para usar en las siguientes inserciones
DO $$
DECLARE
    destino_cancun_id UUID;
    destino_paris_id UUID;
    destino_tokio_id UUID;
    destino_peru_id UUID;
    destino_santorini_id UUID;
    proveedor_hotel_cancun_id UUID;
    proveedor_aerolineas_id UUID;
    proveedor_aventuras_id UUID;
    proveedor_hotel_paris_id UUID;
    proveedor_transporte_paris_id UUID;
    proveedor_tours_paris_id UUID;
BEGIN
    -- Obtener IDs de destinos
    SELECT id INTO destino_cancun_id FROM public.destinations WHERE city = 'Cancún' LIMIT 1;
    SELECT id INTO destino_paris_id FROM public.destinations WHERE city = 'París' LIMIT 1;
    SELECT id INTO destino_tokio_id FROM public.destinations WHERE city = 'Tokio' LIMIT 1;
    SELECT id INTO destino_peru_id FROM public.destinations WHERE city = 'Cusco' LIMIT 1;
    SELECT id INTO destino_santorini_id FROM public.destinations WHERE city = 'Santorini' LIMIT 1;
    
    -- Obtener IDs de proveedores
    SELECT id INTO proveedor_hotel_cancun_id FROM public.providers WHERE name = 'Hotel Paradise Beach' LIMIT 1;
    SELECT id INTO proveedor_aerolineas_id FROM public.providers WHERE name = 'Aerolíneas Turísticas' LIMIT 1;
    SELECT id INTO proveedor_aventuras_id FROM public.providers WHERE name = 'Aventuras Extremas' LIMIT 1;
    SELECT id INTO proveedor_hotel_paris_id FROM public.providers WHERE name = 'Hoteles Europeos Premium' LIMIT 1;
    SELECT id INTO proveedor_transporte_paris_id FROM public.providers WHERE name = 'Transporte Express' LIMIT 1;
    SELECT id INTO proveedor_tours_paris_id FROM public.providers WHERE name = 'Cultura y Tradición Tours' LIMIT 1;

    -- 4. Crear Hospedajes
    INSERT INTO public.accommodations (
        destination_id, provider_id, name, type, description, 
        price_per_night, capacity, amenities, is_available
    ) VALUES
    (destino_cancun_id, proveedor_hotel_cancun_id, 'Hotel Paradise Beach - Habitación Deluxe', 'hotel', 
     'Habitación con vista al mar, cama king size, balcón privado, minibar', 150.00, 2, 
     ARRAY['WiFi', 'Piscina', 'Desayuno', 'Estacionamiento', 'Gimnasio', 'Spa'], true),
    (destino_cancun_id, proveedor_hotel_cancun_id, 'Hotel Paradise Beach - Suite Presidencial', 'hotel',
     'Suite de lujo con jacuzzi privado, terraza con vista al mar', 350.00, 4,
     ARRAY['WiFi', 'Piscina', 'Desayuno', 'Estacionamiento', 'Gimnasio', 'Spa', 'Jacuzzi', 'Room Service'], true),
    (destino_paris_id, proveedor_hotel_paris_id, 'Hotel Champs Élysées', 'hotel',
     'Hotel boutique en el corazón de París, cerca de los principales monumentos', 200.00, 2,
     ARRAY['WiFi', 'Desayuno', 'Servicio de Concierge'], true),
    (destino_paris_id, proveedor_hotel_paris_id, 'Apartamento Montmartre', 'apartamento',
     'Apartamento acogedor en el barrio bohemio de Montmartre', 120.00, 4,
     ARRAY['WiFi', 'Cocina', 'Lavadora'], true),
    (destino_tokio_id, NULL, 'Hotel Sakura', 'hotel',
     'Hotel tradicional japonés con tatami y baños termales', 180.00, 2,
     ARRAY['WiFi', 'Onsen', 'Desayuno tradicional'], true)
    ON CONFLICT DO NOTHING;

    -- 5. Crear Transportes
    INSERT INTO public.transports (
        destination_id, provider_id, name, type, description, price, capacity, is_available
    ) VALUES
    (destino_cancun_id, proveedor_aerolineas_id, 'Vuelo Directo a Cancún', 'avión',
     'Vuelo directo desde tu ciudad de origen', 500.00, 200, true),
    (destino_cancun_id, NULL, 'Traslado Aeropuerto-Hotel', 'auto privado',
     'Servicio de traslado privado desde el aeropuerto', 50.00, 4, true),
    (destino_paris_id, proveedor_aerolineas_id, 'Vuelo a París', 'avión',
     'Vuelo internacional a París con escala', 800.00, 300, true),
    (destino_paris_id, proveedor_transporte_paris_id, 'Traslado Privado CDG', 'auto privado',
     'Traslado privado desde el aeropuerto Charles de Gaulle', 80.00, 4, true),
    (destino_paris_id, NULL, 'Pase de Metro París', 'tren',
     'Pase ilimitado de 7 días para el metro de París', 30.00, 1, true),
    (destino_tokio_id, NULL, 'Vuelo a Tokio', 'avión',
     'Vuelo internacional a Tokio', 1200.00, 350, true),
    (destino_tokio_id, NULL, 'JR Pass 7 días', 'tren',
     'Pase de tren de alta velocidad para 7 días', 250.00, 1, true)
    ON CONFLICT DO NOTHING;

    -- 6. Crear Actividades
    INSERT INTO public.activities (
        destination_id, provider_id, name, type, description, duration_hours, price, capacity, is_available
    ) VALUES
    (destino_cancun_id, proveedor_aventuras_id, 'Snorkel en Arrecifes', 'aventura',
     'Explora los arrecifes de coral con equipo profesional y guía experto', 3.0, 75.00, 10, true),
    (destino_cancun_id, proveedor_aventuras_id, 'Tour a Chichen Itzá', 'cultural',
     'Visita a una de las 7 maravillas del mundo, la antigua ciudad maya', 8.0, 120.00, 25, true),
    (destino_cancun_id, NULL, 'Nado con Delfines', 'recreativo',
     'Experiencia única nadando con delfines en su hábitat natural', 1.5, 150.00, 8, true),
    (destino_paris_id, proveedor_tours_paris_id, 'Tour del Louvre', 'cultural',
     'Visita guiada al museo más famoso del mundo con guía experto', 3.0, 60.00, 15, true),
    (destino_paris_id, proveedor_tours_paris_id, 'Tour Gastronómico por Montmartre', 'gastronómico',
     'Degustación de comida francesa tradicional en el barrio bohemio', 2.5, 85.00, 12, true),
    (destino_paris_id, NULL, 'Paseo en Barco por el Sena', 'recreativo',
     'Crucero por el río Sena con cena incluida', 2.0, 95.00, 50, true),
    (destino_tokio_id, NULL, 'Tour de Templos Tradicionales', 'cultural',
     'Visita a los templos más importantes de Tokio con guía local', 4.0, 70.00, 20, true),
    (destino_tokio_id, NULL, 'Clase de Sushi', 'gastronómico',
     'Aprende a hacer sushi tradicional con chef profesional', 2.0, 100.00, 8, true),
    (destino_tokio_id, NULL, 'Visita al Monte Fuji', 'aventura',
     'Excursión de día completo al Monte Fuji con guía', 10.0, 150.00, 15, true)
    ON CONFLICT DO NOTHING;

    -- 7. Crear Paquetes
    INSERT INTO public.packages (
        destination_id, name, description, duration_days, base_price, is_customizable, is_active
    ) VALUES
    (destino_cancun_id, 'Paquete Todo Incluido Cancún', 
     'Paquete completo con hospedaje, vuelo y actividades incluidas', 7, 2000.00, true, true),
    (destino_paris_id, 'Escapada Romántica a París',
     'Paquete perfecto para parejas con hospedaje céntrico y tours culturales', 5, 2500.00, true, true),
    (destino_tokio_id, 'Aventura en Tokio',
     'Descubre la cultura japonesa con este paquete completo', 10, 3500.00, true, true)
    ON CONFLICT DO NOTHING;

END $$;

-- Verificar que los datos se insertaron correctamente
SELECT 
    (SELECT COUNT(*) FROM public.destinations) as total_destinos,
    (SELECT COUNT(*) FROM public.providers) as total_proveedores,
    (SELECT COUNT(*) FROM public.accommodations) as total_hospedajes,
    (SELECT COUNT(*) FROM public.transports) as total_transportes,
    (SELECT COUNT(*) FROM public.activities) as total_actividades,
    (SELECT COUNT(*) FROM public.packages) as total_paquetes;



