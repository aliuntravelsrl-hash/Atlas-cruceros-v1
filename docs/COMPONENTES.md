# Catálogo de Componentes React (Cruceros v1)

Este documento mantiene un registro de los componentes visuales desarrollados para la plataforma de cruceros en el frontend (`atlas-booking-frontend-v2`).

## Estructura Actual

### 1. `CrucerosPage.jsx` (Página Principal de Cruceros)
- **Ubicación:** `src/pages/cruceros/CrucerosPage.jsx`
- **Propósito:** Landing page principal. Permite iniciar la búsqueda y muestra ofertas exclusivas, destinos populares y navieras afiliadas.
- **Línea Gráfica:** Tema oscuro ("Black & Yellow"), contrastes altos, diseño brutalista.
- **Secciones:**
  - Hero Search Bar (Motor de búsqueda inicial).
  - Popular Destinations (Grid de tarjetas fotográficas).
  - Exclusive Deals (Tarjetas con overlays oscuros y botones amarillos).
  - Top Partner Cruise Lines (Logos estáticos).

### 2. `CrucerosSearchPage.jsx` (Resultados de Búsqueda)
- **Ubicación:** `src/pages/cruceros/CrucerosSearchPage.jsx`
- **Propósito:** Mostrar resultados dinámicos extraídos por el backend/scraper. 
- **Componentes Internos (A extraer en el futuro):**
  - **Sidebar Filter:** Menú lateral de filtros por precio, fechas, naviera.
  - **CruiseCard:** Tarjeta principal de resultados. Muestra el barco, itinerario, foto, precios base y promociones (BOGO, NRD).
  - **PricingTable:** Desglose de precios por fecha y tipo de cabina (Inside, Outside, Balcony, Suite).

## Componentización Futura (Roadmap)
A medida que el proyecto escale, estos archivos grandes se dividirán en micro-componentes dentro de `src/components/cruceros/`:
- `CruiseSearchEngine.jsx`
- `CruiseResultCard.jsx`
- `CabinPriceRow.jsx`
- `CruiseFilterSidebar.jsx`
