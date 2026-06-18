# Sánguches de Amin — Next.js

Migración de la landing original (HTML/CSS/JS puro, en la carpeta padre) a
Next.js con App Router, organizada por features (Screaming Architecture).

## Comandos

```bash
npm run dev     # desarrollo en http://localhost:3000
npm run build   # build de producción
npm run start   # servir el build
npm run lint    # ESLint
```

## Estructura

```
src/
├── app/                  # Composición de la página + SEO
│   ├── layout.tsx        # Fuentes (next/font), Metadata API, script anti-flash de tema
│   ├── page.tsx          # Home: compone las secciones + JSON-LD
│   ├── globals.css       # Sistema de diseño (portado tal cual de styles.css)
│   ├── sitemap.ts        # genera /sitemap.xml
│   ├── robots.ts         # genera /robots.txt
│   └── _components/      # Header y Footer
├── features/             # Una carpeta por dominio del negocio
│   ├── menu/             # Catálogo: única fuente de verdad de productos y precios
│   ├── pedido/           # Carrito: steppers, resumen, link de WhatsApp pre-armado
│   ├── stock/            # Banner de urgencia con stock simulado en tiempo real
│   ├── hero/             # Sección principal de sánguches de miga
│   ├── tema/             # Modo claro/oscuro con persistencia en localStorage
│   ├── testimonios/      # Reseñas de compañeros
│   └── faq/              # Preguntas frecuentes
└── shared/               # Solo lo genuinamente transversal
    ├── config.ts         # Número de WhatsApp, nombre del sitio, URL pública
    ├── lib/format.ts     # Formato de moneda es-AR
    └── ui/icons.tsx      # Íconos SVG compartidos
```

Cada feature agrupa sus propios `components/`, `hooks/`, `lib/` y `data/`.

## Configuración

- **Número de WhatsApp y nombre del sitio**: [src/shared/config.ts](src/shared/config.ts)
- **Precios y productos**: [src/features/menu/data/productos.ts](src/features/menu/data/productos.ts)
- **Dominio público** (para Open Graph, sitemap y robots): definir la variable
  de entorno `NEXT_PUBLIC_SITE_URL` en producción, p.ej.:

  ```
  NEXT_PUBLIC_SITE_URL=https://sanguchesdeamin.com
  ```

## SEO

- Página 100% estática (SSG): todo el contenido es indexable.
- Metadata API con title, description y Open Graph (se corrigieron los typos
  del original: "SándwicheLde" y la imagen OG inexistente).
- JSON-LD de `FoodEstablishment` con la oferta de productos.
- `next/image` para las fotos (lazy load + srcset) y `next/font` para las
  tipografías (sin requests a Google Fonts, sin layout shift).
- `sitemap.xml` y `robots.txt` generados.

## Analítica

Los bloques de Google Analytics 4 y Microsoft Clarity del sitio original no se
migraron porque estaban comentados. Para activarlos en Next.js, usar
[`@next/third-parties`](https://nextjs.org/docs/app/guides/third-party-libraries)
(`GoogleAnalytics`) en `layout.tsx`.
