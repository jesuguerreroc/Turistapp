-- =============================================
-- DATOS COMPLETOS DE PRUEBA PARA TURISTAPP
-- =============================================
-- Ejecuta este script en Supabase SQL Editor después de aplicar schema.sql
-- Este script incluye: 15 destinos, 20 proveedores, 30 hospedajes, 
-- 25 transportes, 40 actividades, 12 paquetes y 10 usuarios de prueba

-- =============================================
-- 1. DESTINOS (15 destinos)
-- =============================================
INSERT INTO public.destinations (name, description, country, city, is_featured, is_active, image_url) VALUES
('Cancún, México', 'Hermosas playas de arena blanca y aguas turquesas en el Caribe mexicano. Perfecto para relajarse y disfrutar del sol.', 'México', 'Cancún', true, true, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'),
('París, Francia', 'La ciudad del amor y la luz. Descubre la Torre Eiffel, el Louvre y los encantadores cafés parisinos.', 'Francia', 'París', true, true, 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'),
('Tokio, Japón', 'Una mezcla fascinante de tradición y modernidad. Explora templos antiguos y tecnología de vanguardia.', 'Japón', 'Tokio', true, true, 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800'),
('Machu Picchu, Perú', 'La ciudadela inca perdida en las montañas. Una de las maravillas del mundo moderno.', 'Perú', 'Cusco', false, true, 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800'),
('Santorini, Grecia', 'Isla griega con casas blancas y cúpulas azules. Atardeceres espectaculares sobre el mar Egeo.', 'Grecia', 'Santorini', true, true, 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800'),
('Barcelona, España', 'Ciudad cosmopolita con arquitectura modernista, playas mediterráneas y una vida nocturna vibrante.', 'España', 'Barcelona', true, true, 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800'),
('Nueva York, USA', 'La ciudad que nunca duerme. Rascacielos icónicos, Broadway, museos de clase mundial y cultura diversa.', 'Estados Unidos', 'Nueva York', true, true, 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800'),
('Roma, Italia', 'La Ciudad Eterna. Historia antigua, arte renacentista, deliciosa comida italiana y arquitectura impresionante.', 'Italia', 'Roma', true, true, 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800'),
('Bali, Indonesia', 'Isla paradisíaca con templos hindúes, playas de ensueño, arrozales en terrazas y cultura espiritual.', 'Indonesia', 'Bali', true, true, 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800'),
('Dubái, Emiratos Árabes', 'Lujo y modernidad en el desierto. Rascacielos futuristas, centros comerciales gigantes y aventuras en el desierto.', 'Emiratos Árabes Unidos', 'Dubái', true, true, 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800'),
('Londres, Reino Unido', 'Capital histórica con palacios reales, museos gratuitos, teatros de West End y cultura británica clásica.', 'Reino Unido', 'Londres', true, true, 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800'),
('Río de Janeiro, Brasil', 'Ciudad vibrante con playas famosas, carnaval, montañas impresionantes y samba en cada esquina.', 'Brasil', 'Río de Janeiro', true, true, 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800'),
('Sídney, Australia', 'Puerto icónico con la Ópera de Sídney, playas urbanas, vida al aire libre y cultura relajada.', 'Australia', 'Sídney', false, true, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'),
('Marrakech, Marruecos', 'Ciudad imperial con zocos coloridos, palacios antiguos, jardines exóticos y cultura árabe auténtica.', 'Marruecos', 'Marrakech', false, true, 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800'),
('Praga, República Checa', 'Ciudad de cuento de hadas con arquitectura gótica, castillos medievales y cerveza checa legendaria.', 'República Checa', 'Praga', false, true, 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=800')
ON CONFLICT DO NOTHING;

-- =============================================
-- 2. PROVEEDORES (20 proveedores)
-- =============================================
INSERT INTO public.providers (name, type, contact_email, contact_phone, address, description, is_active) VALUES
-- Proveedores de Hospedaje
('Hotel Paradise Beach', 'hospedaje', 'contacto@hotelparadise.com', '+52 998 123 4567', 'Boulevard Kukulcan, Cancún', 'Cadena hotelera de lujo especializada en resorts todo incluido', true),
('Hoteles Europeos Premium', 'hospedaje', 'reservas@hoteleseuropeos.com', '+33 1 23 45 67 89', 'Champs-Élysées, París', 'Hoteles boutique en las mejores ubicaciones de Europa', true),
('Grand Hotels International', 'hospedaje', 'info@grandhotels.com', '+1 212 555 0100', 'Manhattan, Nueva York', 'Hoteles de lujo en las principales ciudades del mundo', true),
('Boutique Stays', 'hospedaje', 'hello@boutiquestays.com', '+39 06 1234 5678', 'Centro Histórico, Roma', 'Hoteles boutique únicos con diseño exclusivo', true),
('Resort Paradise', 'hospedaje', 'bookings@resortparadise.com', '+62 361 123456', 'Seminyak, Bali', 'Resorts de lujo en destinos paradisíacos', true),
('Luxury Suites', 'hospedaje', 'reservations@luxurysuites.com', '+971 4 123 4567', 'Downtown, Dubái', 'Suites de lujo con todas las comodidades', true),
('Cozy Apartments', 'hospedaje', 'info@cozyapartments.com', '+44 20 1234 5678', 'Camden, Londres', 'Apartamentos acogedores en ubicaciones céntricas', true),
('Beach Resorts', 'hospedaje', 'contact@beachresorts.com', '+55 21 1234 5678', 'Copacabana, Río de Janeiro', 'Resorts frente al mar en las mejores playas', true),

-- Proveedores de Transporte
('Aerolíneas Turísticas', 'transporte', 'ventas@aeroturisticas.com', '+52 55 1234 5678', 'Aeropuerto Internacional, CDMX', 'Vuelos nacionales e internacionales a destinos turísticos', true),
('Transporte Express', 'transporte', 'contacto@transporteexpress.com', '+33 1 98 76 54 32', 'Aeropuerto Charles de Gaulle, París', 'Servicio de transporte privado y compartido', true),
('Global Airlines', 'transporte', 'bookings@globalairlines.com', '+1 800 555 1234', 'JFK Airport, Nueva York', 'Aerolínea internacional con rutas globales', true),
('City Transfers', 'transporte', 'info@citytransfers.com', '+39 06 9876 5432', 'Aeropuerto Fiumicino, Roma', 'Traslados privados y compartidos en Italia', true),
('Island Hopper', 'transporte', 'reservations@islandhopper.com', '+62 361 987654', 'Aeropuerto Ngurah Rai, Bali', 'Vuelos y traslados entre islas', true),
('Desert Tours Transport', 'transporte', 'contact@deserttours.com', '+971 4 987 6543', 'Aeropuerto Internacional, Dubái', 'Transporte para tours en el desierto', true),
('London Transport Co', 'transporte', 'hello@londontransport.com', '+44 20 9876 5432', 'Heathrow Airport, Londres', 'Servicio de transporte en Londres y Reino Unido', true),
('Rio Shuttle', 'transporte', 'info@rioshuttle.com', '+55 21 9876 5432', 'Aeropuerto Galeão, Río de Janeiro', 'Traslados y tours en Río de Janeiro', true),

-- Proveedores de Actividades
('Aventuras Extremas', 'actividad', 'info@aventurasextremas.com', '+52 998 987 6543', 'Zona Hotelera, Cancún', 'Tours de aventura y actividades acuáticas', true),
('Cultura y Tradición Tours', 'actividad', 'tours@culturaytradicion.com', '+33 1 11 22 33 44', 'Centro de París', 'Tours culturales y gastronómicos por París', true),
('Adventure World', 'actividad', 'book@adventureworld.com', '+1 212 555 9876', 'Times Square, Nueva York', 'Tours de aventura y experiencias únicas', true),
('Cultural Experiences', 'actividad', 'info@culturalexp.com', '+39 06 1111 2222', 'Centro Histórico, Roma', 'Tours culturales y gastronómicos en Italia', true)
ON CONFLICT DO NOTHING;

-- =============================================
-- 3. HOSPEDAJES (30 hospedajes)
-- =============================================
DO $$
DECLARE
    d_cancun UUID; d_paris UUID; d_tokio UUID; d_peru UUID; d_santorini UUID;
    d_barcelona UUID; d_ny UUID; d_roma UUID; d_bali UUID; d_dubai UUID;
    d_london UUID; d_rio UUID; d_sydney UUID; d_marrakech UUID; d_praga UUID;
    p_hotel1 UUID; p_hotel2 UUID; p_hotel3 UUID; p_hotel4 UUID; p_hotel5 UUID;
    p_hotel6 UUID; p_hotel7 UUID; p_hotel8 UUID;
BEGIN
    -- Obtener IDs de destinos
    SELECT id INTO d_cancun FROM public.destinations WHERE city = 'Cancún' LIMIT 1;
    SELECT id INTO d_paris FROM public.destinations WHERE city = 'París' LIMIT 1;
    SELECT id INTO d_tokio FROM public.destinations WHERE city = 'Tokio' LIMIT 1;
    SELECT id INTO d_peru FROM public.destinations WHERE city = 'Cusco' LIMIT 1;
    SELECT id INTO d_santorini FROM public.destinations WHERE city = 'Santorini' LIMIT 1;
    SELECT id INTO d_barcelona FROM public.destinations WHERE city = 'Barcelona' LIMIT 1;
    SELECT id INTO d_ny FROM public.destinations WHERE city = 'Nueva York' LIMIT 1;
    SELECT id INTO d_roma FROM public.destinations WHERE city = 'Roma' LIMIT 1;
    SELECT id INTO d_bali FROM public.destinations WHERE city = 'Bali' LIMIT 1;
    SELECT id INTO d_dubai FROM public.destinations WHERE city = 'Dubái' LIMIT 1;
    SELECT id INTO d_london FROM public.destinations WHERE city = 'Londres' LIMIT 1;
    SELECT id INTO d_rio FROM public.destinations WHERE city = 'Río de Janeiro' LIMIT 1;
    SELECT id INTO d_sydney FROM public.destinations WHERE city = 'Sídney' LIMIT 1;
    SELECT id INTO d_marrakech FROM public.destinations WHERE city = 'Marrakech' LIMIT 1;
    SELECT id INTO d_praga FROM public.destinations WHERE city = 'Praga' LIMIT 1;
    
    -- Obtener IDs de proveedores
    SELECT id INTO p_hotel1 FROM public.providers WHERE name = 'Hotel Paradise Beach' LIMIT 1;
    SELECT id INTO p_hotel2 FROM public.providers WHERE name = 'Hoteles Europeos Premium' LIMIT 1;
    SELECT id INTO p_hotel3 FROM public.providers WHERE name = 'Grand Hotels International' LIMIT 1;
    SELECT id INTO p_hotel4 FROM public.providers WHERE name = 'Boutique Stays' LIMIT 1;
    SELECT id INTO p_hotel5 FROM public.providers WHERE name = 'Resort Paradise' LIMIT 1;
    SELECT id INTO p_hotel6 FROM public.providers WHERE name = 'Luxury Suites' LIMIT 1;
    SELECT id INTO p_hotel7 FROM public.providers WHERE name = 'Cozy Apartments' LIMIT 1;
    SELECT id INTO p_hotel8 FROM public.providers WHERE name = 'Beach Resorts' LIMIT 1;

    -- Cancún
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_cancun, p_hotel1, 'Hotel Paradise Beach - Habitación Deluxe', 'hotel', 'Habitación con vista al mar, cama king size, balcón privado', 150.00, 2, ARRAY['WiFi', 'Piscina', 'Desayuno', 'Estacionamiento', 'Gimnasio', 'Spa'], true),
    (d_cancun, p_hotel1, 'Hotel Paradise Beach - Suite Presidencial', 'hotel', 'Suite de lujo con jacuzzi privado, terraza con vista al mar', 350.00, 4, ARRAY['WiFi', 'Piscina', 'Desayuno', 'Estacionamiento', 'Gimnasio', 'Spa', 'Jacuzzi', 'Room Service'], true),
    (d_cancun, NULL, 'Hostal Playa Azul', 'hostal', 'Hostal económico cerca de la playa, ambiente joven y relajado', 45.00, 4, ARRAY['WiFi', 'Cocina compartida'], true);

    -- París
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_paris, p_hotel2, 'Hotel Champs Élysées', 'hotel', 'Hotel boutique en el corazón de París, cerca de los principales monumentos', 200.00, 2, ARRAY['WiFi', 'Desayuno', 'Servicio de Concierge'], true),
    (d_paris, p_hotel2, 'Apartamento Montmartre', 'apartamento', 'Apartamento acogedor en el barrio bohemio de Montmartre', 120.00, 4, ARRAY['WiFi', 'Cocina', 'Lavadora'], true),
    (d_paris, NULL, 'Hotel Louvre', 'hotel', 'Hotel histórico cerca del Museo del Louvre', 180.00, 2, ARRAY['WiFi', 'Desayuno'], true);

    -- Tokio
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_tokio, NULL, 'Hotel Sakura', 'hotel', 'Hotel tradicional japonés con tatami y baños termales', 180.00, 2, ARRAY['WiFi', 'Onsen', 'Desayuno tradicional'], true),
    (d_tokio, NULL, 'Capsule Hotel Shibuya', 'hotel', 'Experiencia única en hotel cápsula moderno', 60.00, 1, ARRAY['WiFi', 'Almacenamiento'], true),
    (d_tokio, NULL, 'Ryokan Tradicional', 'hotel', 'Posada tradicional japonesa con servicio completo', 250.00, 2, ARRAY['WiFi', 'Onsen', 'Cena kaiseki', 'Yukata'], true);

    -- Barcelona
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_barcelona, NULL, 'Hotel Gaudi', 'hotel', 'Hotel moderno cerca de la Sagrada Familia', 130.00, 2, ARRAY['WiFi', 'Desayuno', 'Terraza'], true),
    (d_barcelona, NULL, 'Apartamento Gótico', 'apartamento', 'Apartamento en el barrio gótico, zona histórica', 100.00, 4, ARRAY['WiFi', 'Cocina'], true);

    -- Nueva York
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_ny, p_hotel3, 'Manhattan Luxury Hotel', 'hotel', 'Hotel de lujo en el corazón de Manhattan', 300.00, 2, ARRAY['WiFi', 'Gimnasio', 'Spa', 'Room Service'], true),
    (d_ny, NULL, 'Brooklyn Loft', 'apartamento', 'Loft moderno en Brooklyn con vista a Manhattan', 180.00, 4, ARRAY['WiFi', 'Cocina completa'], true);

    -- Roma
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_roma, p_hotel4, 'Hotel Coliseo', 'hotel', 'Hotel histórico cerca del Coliseo Romano', 160.00, 2, ARRAY['WiFi', 'Desayuno italiano'], true),
    (d_roma, NULL, 'Apartamento Trastevere', 'apartamento', 'Apartamento en el encantador barrio de Trastevere', 110.00, 3, ARRAY['WiFi', 'Cocina'], true);

    -- Bali
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_bali, p_hotel5, 'Villa Ubud', 'resort', 'Villa privada con piscina en Ubud, rodeada de arrozales', 200.00, 4, ARRAY['WiFi', 'Piscina privada', 'Desayuno', 'Yoga'], true),
    (d_bali, p_hotel5, 'Beach Resort Seminyak', 'resort', 'Resort frente al mar en Seminyak', 180.00, 2, ARRAY['WiFi', 'Piscina', 'Spa', 'Restaurante'], true);

    -- Dubái
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_dubai, p_hotel6, 'Burj Al Arab Suite', 'hotel', 'Suite de lujo en el hotel más icónico de Dubái', 800.00, 2, ARRAY['WiFi', 'Butler', 'Spa', 'Helipuerto'], true),
    (d_dubai, NULL, 'Hotel Downtown', 'hotel', 'Hotel moderno en el centro de Dubái', 200.00, 2, ARRAY['WiFi', 'Gimnasio', 'Piscina'], true);

    -- Londres
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_london, p_hotel7, 'Apartamento Camden', 'apartamento', 'Apartamento en Camden, zona alternativa de Londres', 140.00, 3, ARRAY['WiFi', 'Cocina'], true),
    (d_london, NULL, 'Hotel Westminster', 'hotel', 'Hotel cerca del Big Ben y Westminster', 220.00, 2, ARRAY['WiFi', 'Desayuno inglés'], true);

    -- Río de Janeiro
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_rio, p_hotel8, 'Copacabana Beach Hotel', 'hotel', 'Hotel frente a la playa de Copacabana', 150.00, 2, ARRAY['WiFi', 'Vista al mar', 'Desayuno'], true),
    (d_rio, NULL, 'Ipanema Apartment', 'apartamento', 'Apartamento en Ipanema, cerca de la playa', 120.00, 4, ARRAY['WiFi', 'Cocina'], true);

    -- Sídney
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_sydney, NULL, 'Harbour View Hotel', 'hotel', 'Hotel con vista al puerto y la Ópera de Sídney', 250.00, 2, ARRAY['WiFi', 'Vista al puerto', 'Desayuno'], true);

    -- Marrakech
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_marrakech, NULL, 'Riad Tradicional', 'hotel', 'Riad tradicional marroquí en la medina', 80.00, 2, ARRAY['WiFi', 'Patio interior', 'Té marroquí'], true);

    -- Praga
    INSERT INTO public.accommodations (destination_id, provider_id, name, type, description, price_per_night, capacity, amenities, is_available) VALUES
    (d_praga, NULL, 'Hotel Castillo', 'hotel', 'Hotel histórico cerca del Castillo de Praga', 100.00, 2, ARRAY['WiFi', 'Desayuno', 'Vista al castillo'], true);

END $$;

-- =============================================
-- 4. TRANSPORTES (25 transportes)
-- =============================================
DO $$
DECLARE
    d_cancun UUID; d_paris UUID; d_tokio UUID; d_barcelona UUID; d_ny UUID;
    d_roma UUID; d_bali UUID; d_dubai UUID; d_london UUID; d_rio UUID;
    d_sydney UUID; d_marrakech UUID; d_praga UUID;
    p_aero1 UUID; p_trans1 UUID; p_aero2 UUID; p_trans2 UUID;
BEGIN
    SELECT id INTO d_cancun FROM public.destinations WHERE city = 'Cancún' LIMIT 1;
    SELECT id INTO d_paris FROM public.destinations WHERE city = 'París' LIMIT 1;
    SELECT id INTO d_tokio FROM public.destinations WHERE city = 'Tokio' LIMIT 1;
    SELECT id INTO d_barcelona FROM public.destinations WHERE city = 'Barcelona' LIMIT 1;
    SELECT id INTO d_ny FROM public.destinations WHERE city = 'Nueva York' LIMIT 1;
    SELECT id INTO d_roma FROM public.destinations WHERE city = 'Roma' LIMIT 1;
    SELECT id INTO d_bali FROM public.destinations WHERE city = 'Bali' LIMIT 1;
    SELECT id INTO d_dubai FROM public.destinations WHERE city = 'Dubái' LIMIT 1;
    SELECT id INTO d_london FROM public.destinations WHERE city = 'Londres' LIMIT 1;
    SELECT id INTO d_rio FROM public.destinations WHERE city = 'Río de Janeiro' LIMIT 1;
    SELECT id INTO d_sydney FROM public.destinations WHERE city = 'Sídney' LIMIT 1;
    SELECT id INTO d_marrakech FROM public.destinations WHERE city = 'Marrakech' LIMIT 1;
    SELECT id INTO d_praga FROM public.destinations WHERE city = 'Praga' LIMIT 1;
    
    SELECT id INTO p_aero1 FROM public.providers WHERE name = 'Aerolíneas Turísticas' LIMIT 1;
    SELECT id INTO p_trans1 FROM public.providers WHERE name = 'Transporte Express' LIMIT 1;
    SELECT id INTO p_aero2 FROM public.providers WHERE name = 'Global Airlines' LIMIT 1;
    SELECT id INTO p_trans2 FROM public.providers WHERE name = 'City Transfers' LIMIT 1;

    INSERT INTO public.transports (destination_id, provider_id, name, type, description, price, capacity, is_available) VALUES
    -- Cancún
    (d_cancun, p_aero1, 'Vuelo Directo a Cancún', 'avión', 'Vuelo directo desde tu ciudad de origen', 500.00, 200, true),
    (d_cancun, NULL, 'Traslado Aeropuerto-Hotel', 'auto privado', 'Servicio de traslado privado desde el aeropuerto', 50.00, 4, true),
    (d_cancun, NULL, 'Renta de Auto', 'auto privado', 'Auto para renta durante tu estancia', 40.00, 5, true),
    
    -- París
    (d_paris, p_aero1, 'Vuelo a París', 'avión', 'Vuelo internacional a París con escala', 800.00, 300, true),
    (d_paris, p_trans1, 'Traslado Privado CDG', 'auto privado', 'Traslado privado desde el aeropuerto Charles de Gaulle', 80.00, 4, true),
    (d_paris, NULL, 'Pase de Metro París', 'tren', 'Pase ilimitado de 7 días para el metro de París', 30.00, 1, true),
    (d_paris, NULL, 'Tour en Bicicleta', 'auto privado', 'Bicicleta para explorar París', 25.00, 1, true),
    
    -- Tokio
    (d_tokio, p_aero2, 'Vuelo a Tokio', 'avión', 'Vuelo internacional a Tokio', 1200.00, 350, true),
    (d_tokio, NULL, 'JR Pass 7 días', 'tren', 'Pase de tren de alta velocidad para 7 días', 250.00, 1, true),
    (d_tokio, NULL, 'Traslado Narita', 'auto privado', 'Traslado desde el aeropuerto Narita', 100.00, 4, true),
    
    -- Barcelona
    (d_barcelona, NULL, 'Vuelo a Barcelona', 'avión', 'Vuelo a Barcelona', 600.00, 250, true),
    (d_barcelona, NULL, 'Metro Barcelona', 'tren', 'Pase de metro para 5 días', 25.00, 1, true),
    
    -- Nueva York
    (d_ny, p_aero2, 'Vuelo a Nueva York', 'avión', 'Vuelo internacional a JFK', 700.00, 300, true),
    (d_ny, NULL, 'MetroCard 7 días', 'tren', 'Pase ilimitado de metro por 7 días', 35.00, 1, true),
    (d_ny, NULL, 'Traslado JFK', 'taxi', 'Taxi desde el aeropuerto JFK', 60.00, 4, true),
    
    -- Roma
    (d_roma, p_aero2, 'Vuelo a Roma', 'avión', 'Vuelo a Roma Fiumicino', 650.00, 280, true),
    (d_roma, p_trans2, 'Traslado Fiumicino', 'auto privado', 'Traslado privado desde Fiumicino', 70.00, 4, true),
    
    -- Bali
    (d_bali, NULL, 'Vuelo a Bali', 'avión', 'Vuelo internacional a Denpasar', 900.00, 300, true),
    (d_bali, NULL, 'Traslado Aeropuerto', 'auto privado', 'Traslado desde el aeropuerto', 30.00, 4, true),
    
    -- Dubái
    (d_dubai, NULL, 'Vuelo a Dubái', 'avión', 'Vuelo internacional a Dubái', 850.00, 400, true),
    (d_dubai, NULL, 'Metro Dubái', 'tren', 'Pase de metro para 7 días', 40.00, 1, true),
    
    -- Londres
    (d_london, NULL, 'Vuelo a Londres', 'avión', 'Vuelo a Heathrow', 750.00, 320, true),
    (d_london, NULL, 'Oyster Card', 'tren', 'Tarjeta de transporte público', 50.00, 1, true),
    
    -- Río de Janeiro
    (d_rio, NULL, 'Vuelo a Río', 'avión', 'Vuelo internacional a Galeão', 800.00, 300, true),
    (d_rio, NULL, 'Traslado Aeropuerto', 'auto privado', 'Traslado desde el aeropuerto', 45.00, 4, true),
    
    -- Sídney
    (d_sydney, NULL, 'Vuelo a Sídney', 'avión', 'Vuelo internacional a Sídney', 1100.00, 350, true),
    (d_sydney, NULL, 'Opal Card', 'tren', 'Tarjeta de transporte público', 40.00, 1, true);
    
END $$;

-- =============================================
-- 5. ACTIVIDADES (40 actividades)
-- =============================================
DO $$
DECLARE
    d_cancun UUID; d_paris UUID; d_tokio UUID; d_peru UUID; d_santorini UUID;
    d_barcelona UUID; d_ny UUID; d_roma UUID; d_bali UUID; d_dubai UUID;
    d_london UUID; d_rio UUID; d_sydney UUID; d_marrakech UUID; d_praga UUID;
    p_avent1 UUID; p_cult1 UUID; p_avent2 UUID; p_cult2 UUID;
BEGIN
    SELECT id INTO d_cancun FROM public.destinations WHERE city = 'Cancún' LIMIT 1;
    SELECT id INTO d_paris FROM public.destinations WHERE city = 'París' LIMIT 1;
    SELECT id INTO d_tokio FROM public.destinations WHERE city = 'Tokio' LIMIT 1;
    SELECT id INTO d_peru FROM public.destinations WHERE city = 'Cusco' LIMIT 1;
    SELECT id INTO d_santorini FROM public.destinations WHERE city = 'Santorini' LIMIT 1;
    SELECT id INTO d_barcelona FROM public.destinations WHERE city = 'Barcelona' LIMIT 1;
    SELECT id INTO d_ny FROM public.destinations WHERE city = 'Nueva York' LIMIT 1;
    SELECT id INTO d_roma FROM public.destinations WHERE city = 'Roma' LIMIT 1;
    SELECT id INTO d_bali FROM public.destinations WHERE city = 'Bali' LIMIT 1;
    SELECT id INTO d_dubai FROM public.destinations WHERE city = 'Dubái' LIMIT 1;
    SELECT id INTO d_london FROM public.destinations WHERE city = 'Londres' LIMIT 1;
    SELECT id INTO d_rio FROM public.destinations WHERE city = 'Río de Janeiro' LIMIT 1;
    SELECT id INTO d_sydney FROM public.destinations WHERE city = 'Sídney' LIMIT 1;
    SELECT id INTO d_marrakech FROM public.destinations WHERE city = 'Marrakech' LIMIT 1;
    SELECT id INTO d_praga FROM public.destinations WHERE city = 'Praga' LIMIT 1;
    
    SELECT id INTO p_avent1 FROM public.providers WHERE name = 'Aventuras Extremas' LIMIT 1;
    SELECT id INTO p_cult1 FROM public.providers WHERE name = 'Cultura y Tradición Tours' LIMIT 1;
    SELECT id INTO p_avent2 FROM public.providers WHERE name = 'Adventure World' LIMIT 1;
    SELECT id INTO p_cult2 FROM public.providers WHERE name = 'Cultural Experiences' LIMIT 1;

    INSERT INTO public.activities (destination_id, provider_id, name, type, description, duration_hours, price, capacity, is_available) VALUES
    -- Cancún
    (d_cancun, p_avent1, 'Snorkel en Arrecifes', 'aventura', 'Explora los arrecifes de coral con equipo profesional', 3.0, 75.00, 10, true),
    (d_cancun, p_avent1, 'Tour a Chichen Itzá', 'cultural', 'Visita a una de las 7 maravillas del mundo', 8.0, 120.00, 25, true),
    (d_cancun, NULL, 'Nado con Delfines', 'recreativo', 'Experiencia única nadando con delfines', 1.5, 150.00, 8, true),
    (d_cancun, NULL, 'Parasailing', 'aventura', 'Vuela sobre el mar Caribe', 1.0, 80.00, 2, true),
    (d_cancun, NULL, 'Tour de Cenotes', 'aventura', 'Explora cenotes naturales y cuevas', 4.0, 90.00, 12, true),
    
    -- París
    (d_paris, p_cult1, 'Tour del Louvre', 'cultural', 'Visita guiada al museo más famoso del mundo', 3.0, 60.00, 15, true),
    (d_paris, p_cult1, 'Tour Gastronómico por Montmartre', 'gastronómico', 'Degustación de comida francesa tradicional', 2.5, 85.00, 12, true),
    (d_paris, NULL, 'Paseo en Barco por el Sena', 'recreativo', 'Crucero por el río Sena con cena incluida', 2.0, 95.00, 50, true),
    (d_paris, NULL, 'Tour de la Torre Eiffel', 'cultural', 'Visita guiada a la Torre Eiffel con acceso prioritario', 2.0, 45.00, 20, true),
    (d_paris, NULL, 'Clase de Cocina Francesa', 'gastronómico', 'Aprende a cocinar platos franceses tradicionales', 4.0, 120.00, 8, true),
    
    -- Tokio
    (d_tokio, NULL, 'Tour de Templos Tradicionales', 'cultural', 'Visita a los templos más importantes de Tokio', 4.0, 70.00, 20, true),
    (d_tokio, NULL, 'Clase de Sushi', 'gastronómico', 'Aprende a hacer sushi tradicional con chef profesional', 2.0, 100.00, 8, true),
    (d_tokio, NULL, 'Visita al Monte Fuji', 'aventura', 'Excursión de día completo al Monte Fuji', 10.0, 150.00, 15, true),
    (d_tokio, NULL, 'Tour de Anime y Manga', 'cultural', 'Recorrido por los lugares más importantes del anime', 3.0, 60.00, 15, true),
    (d_tokio, NULL, 'Ceremonia del Té', 'cultural', 'Experiencia tradicional de ceremonia del té', 1.5, 50.00, 6, true),
    
    -- Machu Picchu
    (d_peru, NULL, 'Camino del Inca', 'aventura', 'Trekking de 4 días al Machu Picchu', 96.0, 600.00, 16, true),
    (d_peru, NULL, 'Tour a Machu Picchu', 'cultural', 'Visita guiada a Machu Picchu en tren', 12.0, 200.00, 30, true),
    
    -- Barcelona
    (d_barcelona, NULL, 'Tour de Gaudí', 'cultural', 'Visita a las obras de Gaudí incluyendo Sagrada Familia', 4.0, 75.00, 20, true),
    (d_barcelona, NULL, 'Tour de Tapas', 'gastronómico', 'Recorrido por bares degustando tapas tradicionales', 3.0, 65.00, 12, true),
    (d_barcelona, NULL, 'Flamenco Show', 'cultural', 'Espectáculo de flamenco en tablao tradicional', 1.5, 45.00, 50, true),
    
    -- Nueva York
    (d_ny, p_avent2, 'Tour en Helicóptero', 'aventura', 'Vuelo en helicóptero sobre Manhattan', 1.0, 250.00, 6, true),
    (d_ny, NULL, 'Broadway Show', 'cultural', 'Espectáculo de Broadway (tickets incluidos)', 2.5, 150.00, 2, true),
    (d_ny, NULL, 'Tour de Museos', 'cultural', 'Visita al MoMA y Metropolitan Museum', 5.0, 100.00, 15, true),
    (d_ny, NULL, 'Tour de Comida Callejera', 'gastronómico', 'Recorrido por los mejores food trucks', 2.0, 55.00, 10, true),
    
    -- Roma
    (d_roma, p_cult2, 'Tour del Coliseo', 'cultural', 'Visita guiada al Coliseo y Foro Romano', 3.0, 70.00, 25, true),
    (d_roma, p_cult2, 'Tour Gastronómico', 'gastronómico', 'Degustación de comida italiana auténtica', 3.0, 80.00, 12, true),
    (d_roma, NULL, 'Tour del Vaticano', 'cultural', 'Visita a los Museos Vaticanos y Capilla Sixtina', 4.0, 90.00, 20, true),
    
    -- Bali
    (d_bali, NULL, 'Tour de Templos', 'cultural', 'Visita a los templos más importantes de Bali', 6.0, 60.00, 12, true),
    (d_bali, NULL, 'Clase de Yoga', 'recreativo', 'Clase de yoga en un estudio tradicional', 1.5, 35.00, 15, true),
    (d_bali, NULL, 'Tour de Arrozales', 'cultural', 'Recorrido por los arrozales en terrazas', 4.0, 50.00, 10, true),
    
    -- Dubái
    (d_dubai, NULL, 'Safari en el Desierto', 'aventura', 'Aventura en el desierto con cena beduina', 6.0, 120.00, 20, true),
    (d_dubai, NULL, 'Visita al Burj Khalifa', 'cultural', 'Acceso al mirador del edificio más alto del mundo', 2.0, 80.00, 30, true),
    (d_dubai, NULL, 'Tour en Barco por la Marina', 'recreativo', 'Crucero por la marina de Dubái', 2.0, 70.00, 25, true),
    
    -- Londres
    (d_london, NULL, 'Tour del Palacio de Buckingham', 'cultural', 'Visita guiada al palacio real', 2.5, 55.00, 20, true),
    (d_london, NULL, 'Tour de Harry Potter', 'cultural', 'Recorrido por los lugares de Harry Potter', 3.0, 65.00, 25, true),
    (d_london, NULL, 'Afternoon Tea', 'gastronómico', 'Té de la tarde tradicional inglés', 1.5, 45.00, 8, true),
    
    -- Río de Janeiro
    (d_rio, NULL, 'Tour del Cristo Redentor', 'cultural', 'Visita al Cristo Redentor y Pan de Azúcar', 4.0, 80.00, 20, true),
    (d_rio, NULL, 'Clase de Samba', 'cultural', 'Aprende a bailar samba con instructores profesionales', 2.0, 50.00, 15, true),
    (d_rio, NULL, 'Tour de Favela', 'cultural', 'Tour cultural por las favelas con guía local', 3.0, 60.00, 12, true),
    
    -- Sídney
    (d_sydney, NULL, 'Tour de la Ópera', 'cultural', 'Visita guiada a la Ópera de Sídney', 1.5, 40.00, 20, true),
    (d_sydney, NULL, 'Puente Harbour Bridge', 'aventura', 'Escalada del puente Harbour Bridge', 3.0, 200.00, 12, true),
    
    -- Marrakech
    (d_marrakech, NULL, 'Tour de los Zocos', 'cultural', 'Recorrido por los mercados tradicionales', 3.0, 40.00, 15, true),
    (d_marrakech, NULL, 'Tour del Desierto', 'aventura', 'Excursión al desierto del Sahara', 12.0, 150.00, 20, true),
    
    -- Praga
    (d_praga, NULL, 'Tour del Castillo', 'cultural', 'Visita al Castillo de Praga y Catedral', 3.0, 50.00, 20, true),
    (d_praga, NULL, 'Tour de Cerveza', 'gastronómico', 'Degustación de cervezas checas tradicionales', 2.5, 45.00, 12, true);
    
END $$;

-- =============================================
-- 6. PAQUETES (12 paquetes)
-- =============================================
DO $$
DECLARE
    d_cancun UUID; d_paris UUID; d_tokio UUID; d_peru UUID; d_santorini UUID;
    d_barcelona UUID; d_ny UUID; d_roma UUID; d_bali UUID; d_dubai UUID;
    d_london UUID; d_rio UUID;
BEGIN
    SELECT id INTO d_cancun FROM public.destinations WHERE city = 'Cancún' LIMIT 1;
    SELECT id INTO d_paris FROM public.destinations WHERE city = 'París' LIMIT 1;
    SELECT id INTO d_tokio FROM public.destinations WHERE city = 'Tokio' LIMIT 1;
    SELECT id INTO d_peru FROM public.destinations WHERE city = 'Cusco' LIMIT 1;
    SELECT id INTO d_santorini FROM public.destinations WHERE city = 'Santorini' LIMIT 1;
    SELECT id INTO d_barcelona FROM public.destinations WHERE city = 'Barcelona' LIMIT 1;
    SELECT id INTO d_ny FROM public.destinations WHERE city = 'Nueva York' LIMIT 1;
    SELECT id INTO d_roma FROM public.destinations WHERE city = 'Roma' LIMIT 1;
    SELECT id INTO d_bali FROM public.destinations WHERE city = 'Bali' LIMIT 1;
    SELECT id INTO d_dubai FROM public.destinations WHERE city = 'Dubái' LIMIT 1;
    SELECT id INTO d_london FROM public.destinations WHERE city = 'Londres' LIMIT 1;
    SELECT id INTO d_rio FROM public.destinations WHERE city = 'Río de Janeiro' LIMIT 1;

    INSERT INTO public.packages (destination_id, name, description, duration_days, base_price, is_customizable, is_active) VALUES
    (d_cancun, 'Paquete Todo Incluido Cancún', 'Paquete completo con hospedaje, vuelo y actividades incluidas. Perfecto para relajarse en el Caribe.', 7, 2000.00, true, true),
    (d_cancun, 'Escapada Romántica Cancún', 'Paquete para parejas con hospedaje de lujo y actividades románticas', 5, 1500.00, true, true),
    
    (d_paris, 'Escapada Romántica a París', 'Paquete perfecto para parejas con hospedaje céntrico y tours culturales', 5, 2500.00, true, true),
    (d_paris, 'Tour Cultural París', 'Descubre la cultura francesa con este paquete completo', 7, 3000.00, true, true),
    
    (d_tokio, 'Aventura en Tokio', 'Descubre la cultura japonesa con este paquete completo', 10, 3500.00, true, true),
    (d_tokio, 'Tokio Express', 'Paquete corto para conocer lo esencial de Tokio', 5, 2000.00, true, true),
    
    (d_peru, 'Aventura Machu Picchu', 'Paquete completo para explorar Machu Picchu y la cultura inca', 8, 2500.00, true, true),
    
    (d_barcelona, 'Barcelona Completa', 'Descubre Barcelona con este paquete que incluye lo mejor de la ciudad', 6, 1800.00, true, true),
    
    (d_ny, 'Nueva York en 5 Días', 'Paquete para conocer lo esencial de la Gran Manzana', 5, 2800.00, true, true),
    
    (d_roma, 'Roma Clásica', 'Paquete para explorar la historia y cultura de Roma', 6, 2200.00, true, true),
    
    (d_bali, 'Bali Relax', 'Paquete de relajación en las playas y templos de Bali', 10, 2500.00, true, true),
    
    (d_dubai, 'Dubái de Lujo', 'Experiencia de lujo en Dubái con todas las comodidades', 7, 4000.00, true, true),
    
    (d_london, 'Londres Clásico', 'Descubre la cultura británica con este paquete completo', 6, 2400.00, true, true),
    
    (d_rio, 'Carnaval en Río', 'Paquete especial para disfrutar del carnaval de Río', 7, 2200.00, true, true);
    
END $$;

-- =============================================
-- 7. USUARIOS DE PRUEBA (10 usuarios)
-- =============================================
-- NOTA: Estos usuarios se crearán en auth.users primero, luego en profiles y user_roles
-- Debes ejecutar esto DESPUÉS de que los usuarios se hayan registrado en la app
-- O puedes crear usuarios directamente aquí (requiere configuración adicional)

-- Para crear usuarios de prueba, primero regístralos en la app, luego ejecuta esto:
-- UPDATE public.user_roles SET role = 'viajero' WHERE user_id IN (
--     SELECT id FROM auth.users WHERE email LIKE '%test%'
-- );

-- O crea usuarios manualmente registrándote con estos emails en la app:
-- test1@turistapp.com, test2@turistapp.com, etc.

-- Verificar datos insertados
SELECT 
    (SELECT COUNT(*) FROM public.destinations) as total_destinos,
    (SELECT COUNT(*) FROM public.providers) as total_proveedores,
    (SELECT COUNT(*) FROM public.accommodations) as total_hospedajes,
    (SELECT COUNT(*) FROM public.transports) as total_transportes,
    (SELECT COUNT(*) FROM public.activities) as total_actividades,
    (SELECT COUNT(*) FROM public.packages) as total_paquetes;



