# Doctor React: Estándares y Herramientas

Esta sección detalla las prácticas ("Doctor React"), herramientas y consideraciones técnicas usadas para el desarrollo de la vista de Cruceros de Aliun Travel.

## Stack Tecnológico Front-End
- **React (Vite):** Framework principal. Todo el código de UI de cruceros se hace como Function Components usando Hooks.
- **Tailwind CSS:** Todo el estilizado de la sección Cruceros se realiza a través de clases utilitarias de Tailwind. No se usan archivos `.css` externos a menos que sea para directivas base.
- **Lucide React:** Librería de iconos oficial. Se utilizan iconos ligeros en SVG (ej. `Anchor`, `Ship`, `MapPin`) para mantener el diseño visual sin penalizar el rendimiento.

## Directrices "Doctor React" para Cruceros

### 1. Performance y Lazy Loading
Las páginas de Cruceros (`CrucerosPage` y `CrucerosSearchPage`) han sido añadidas a `App.jsx` utilizando la función `lazy()` de React.
```javascript
const CrucerosPage = lazy(() => import('./pages/cruceros/CrucerosPage'))
```
*Justificación:* Esto asegura que el código masivo de Tailwind e imágenes de la vista de cruceros no se cargue a los usuarios que solo visitan la página de inicio u hoteles.

### 2. Estilos de Código y Clases Tailwind
- **Colores Corporativos:** Se deben emplear `bg-black`, `bg-zinc-900`, `text-yellow-400`, `bg-yellow-400`. Nunca usar `#hex` directamente en las clases de React a menos que sea un color completamente aislado; para Aliun, usamos las utilidades semánticas de Tailwind.
- **Manejo de Hover/Active:** Los botones brutalistas utilizan modificadores específicos: `hover:bg-yellow-500 hover:shadow-[2px_2px_0_0_#eab308] active:translate-y-0.5`.

### 3. Evitar el "Prop Drilling" y el "Hardcodeo" Largo Plazo
Actualmente, `CrucerosSearchPage.jsx` tiene un array constante `CRUISE_DATA`. 
*Plan de refactorización:* Cuando Supabase y el scraper estén listos, esta página se conectará a un `BookingContext` (o crearemos un `CruiseContext`) para gestionar el estado global, evitando pasar `props` a través de 5 niveles de componentes.

### 4. Accesibilidad y SEO Visual
- Todo el texto importante de cruceros utiliza contraste verificado (Amarillo sobre Negro, o Negro sobre Amarillo).
- Las imágenes de fondo (Unsplash) tienen overlays `bg-black/40` para garantizar que los textos blancos/amarillos por encima sean siempre legibles, independientemente de si la foto del barco es clara u oscura.
