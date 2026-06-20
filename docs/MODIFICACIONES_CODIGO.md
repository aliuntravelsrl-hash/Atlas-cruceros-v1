# Registro de Modificaciones de Código (Changelog)

Este documento es una bitácora para registrar todos los cambios arquitectónicos y visuales que se aplican al frontend y al backend para el motor de cruceros.

## [2026-06-19] Fase 1: Maquetación Front-end
- **Modificado:** `src/App.jsx`
  - Se añadieron las rutas visuales estáticas (`/cruceros` y `/cruceros/search`).
  - Se resolvieron conflictos de merge por actualizaciones previas en otras ramas de la app.
- **Creado:** `src/pages/cruceros/CrucerosPage.jsx`
  - Implementación estática con estilos Tailwind de la vista principal del buscador (Hero search, Ofertas, Destinos).
- **Creado:** `src/pages/cruceros/CrucerosSearchPage.jsx`
  - Implementación estática de resultados inyectando un `CRUISE_DATA` simulado en base a requerimientos (Hurtigruten, Azamara, Disney, Royal Caribbean).
- **Ajuste Visual:**
  - Migración de tema azul estándar a la paleta corporativa **Negro y Amarillo** en las vistas de cruceros.

## Próximos Cambios Previstos (Scraper / Backend)
- **Creación:** Script Node.js usando Firecrawl para la obtención dinámica de `CRUISE_DATA`.
- **Modificación:** Actualizar `CrucerosSearchPage.jsx` para reemplazar la constante `CRUISE_DATA` con un `useEffect` que haga `fetch` a la base de datos Supabase.
