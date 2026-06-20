# Atlas Cruceros v1 - Repositorio Cognitivo & Motor de Extracción

Este repositorio funciona como el núcleo cognitivo y operativo para el proyecto de integración de cruceros de Aliun Travel. Aquí mantenemos tanto la documentación técnica (planes, avances, roadmap) como el código de los motores de extracción de datos.

## Estructura

- `/docs` - Contiene todos los apuntes del proyecto, planes de implementación y registro de avances.
- `/scrapers` - Motor de extracción de datos.
- `scraper.js` - Script principal de extracción (utilizando Firecrawl).

## Tecnologías Principales

- **Node.js** (Entorno de ejecución)
- **Firecrawl API** (Motor de extracción de sitios web complejos, renderizado de JS y parseo mediante LLMs).
- **Supabase** (Destino final de los datos extraídos - *Próximamente*).

## Cómo iniciar el scraper

1. Copia el archivo `.env.example` a `.env` y coloca tu `FIRECRAWL_API_KEY`.
2. Ejecuta `npm install`
3. Ejecuta `node scraper.js`
