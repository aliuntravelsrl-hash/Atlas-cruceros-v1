# Roadmap: Motor de Cruceros v1

## Fase 1: Prueba de Concepto (MVP) - Royal Caribbean
- [x] Configurar repositorio cognitivo e inicializar proyecto Node.js
- [x] Crear interfaz visual en el Frontend (React/Tailwind) con identidad de marca (Negro/Amarillo).
- [ ] Construir script `scraper.js` conectado a la API de **Firecrawl**.
- [ ] Extraer un archivo JSON estructurado con los resultados de cruceros por el Caribe (Royal Caribbean).

## Fase 2: Integración a Base de Datos (Supabase)
- [ ] Diseñar el modelo de datos relacional para Supabase (Tablas: Navieras, Barcos, Regiones, Itinerarios, Salidas, Precios).
- [ ] Crear el "Catálogo Maestro" subiendo logos, fotos de barcos y destinos.
- [ ] Modificar el scraper para que realice un UPSERT en Supabase en lugar de exportar un archivo local JSON.

## Fase 3: Conexión Frontend <-> Supabase
- [ ] Actualizar `atlas-booking-frontend-v2` para que la página `/cruceros/search` obtenga los datos dinámicamente de Supabase mediante consultas a la API.
- [ ] Implementar la lógica de filtros laterales (Fechas, Precios, Destinos).

## Fase 4: Expansión de Navieras (Scale)
- [ ] Generalizar el script del scraper para recibir un array de URLs objetivo.
- [ ] Agregar soporte de extracción para:
  - Disney Cruise Line
  - Azamara
  - MSC Cruises
  - Carnival
- [ ] Automatizar la ejecución del scraper diariamente (CRON job, n8n, o Github Actions) para mantener precios y disponibilidades al día.
