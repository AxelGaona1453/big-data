// Configuración global del negocio (antes al inicio de app.js)

// Número de WhatsApp Business (con código de país)
export const WHATSAPP_NUMBER = "5493704269187";

export const SITE_NAME = "Sánguches de Amin";

// Dominio público del sitio: lo usan la metadata Open Graph, sitemap.xml y robots.txt.
// Definir NEXT_PUBLIC_SITE_URL en producción (p.ej. https://sanguchesdeamin.com).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const INSTAGRAM_URL = "https://www.instagram.com/amingarrido_/";
export const INSTAGRAM_HANDLE = "@amingarrido_";
