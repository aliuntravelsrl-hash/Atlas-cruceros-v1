require('dotenv').config();
const FirecrawlApp = require('@mendable/firecrawl-js').default;
const fs = require('fs');

// Inicializa el cliente usando la variable de entorno FIRECRAWL_API_KEY
const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });

async function scrapeRoyalCaribbean() {
  console.log("Iniciando extracción con Firecrawl para Royal Caribbean...");
  
  // URL de prueba: Búsqueda genérica de cruceros en el Caribe
  const targetUrl = 'https://www.royalcaribbean.com/cruises/?destinationRegionCode_CARIB=true';
  
  try {
    const scrapeResult = await app.scrapeUrl(targetUrl, {
      formats: ['markdown', 'html'],
      waitFor: 3000 // Esperar unos segundos a que carguen dinámicamente los componentes de react
    });
    
    if (!scrapeResult.success) {
      throw new Error(`Fallo en la extracción:\n${scrapeResult.error}`);
    }
    
    console.log("Extracción exitosa. Guardando resultados...");
    
    // Guardar el markdown resultante para su análisis
    fs.writeFileSync('royal_caribbean_raw.md', scrapeResult.markdown, 'utf8');
    
    console.log("Resultados guardados en royal_caribbean_raw.md");
    console.log("\nNota: En una fase posterior usaremos la función 'extract' (LLM) de Firecrawl para obtener directamente un JSON estructurado de este Markdown.");
    
  } catch (error) {
    console.error("Error durante el scrapeo:", error.message);
  }
}

// Verificar si tenemos la API key antes de ejecutar
if (!process.env.FIRECRAWL_API_KEY || process.env.FIRECRAWL_API_KEY === 'fc-...') {
  console.log("⚠️ ATENCIÓN: Por favor, configura tu FIRECRAWL_API_KEY en el archivo .env antes de ejecutar este script.");
} else {
  scrapeRoyalCaribbean();
}
