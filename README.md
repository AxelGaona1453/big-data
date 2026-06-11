# Sánguches de Amin

Landing page para un emprendimiento estudiantil de sánguches de miga y milanesa.
Permite a los clientes armar su pedido con una calculadora interactiva y enviarlo
directamente por WhatsApp con el mensaje ya redactado.

El proyecto fue migrado de un sitio estático (HTML/CSS/JS puro) a **Next.js (App
Router)** con una arquitectura orientada a features (_Screaming Architecture_) y
optimizada para SEO. La app vive en [`web/`](web/).

## Funcionalidades

- **Calculadora de pedidos** — el usuario elige cantidades (milanesa, miga, Coca) y
  variedad de milanesa (carne/pollo), y ve el total en tiempo real
- **Integración con WhatsApp** — genera un mensaje pre-armado con el detalle del
  pedido y abre WhatsApp con un clic
- **Stock simulado** — el inventario baja aleatoriamente cada 20-70 segundos para
  generar urgencia de compra, con banner que alterna entre milanesa y miga
- **Hero carousel** — rota entre milanesa y miga cada 20s, con indicadores manuales
- **Modo oscuro / claro** — con persistencia en `localStorage` y sin destello al cargar
- **Diseño mobile-first** — optimizado para celular con breakpoints para desktop (768px+)
- **SEO** — SSG, Metadata API con Open Graph, JSON-LD, `sitemap.xml` y `robots.txt`

## Stack

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router) |
| Lenguaje | TypeScript |
| UI | React 19 (Server + Client Components) |
| Estilos | CSS con variables y media queries (sistema de diseño propio) |
| Fuentes | `next/font` — Inter + Plus Jakarta Sans (self-hosted) |
| Imágenes | `next/image` |
| Pedidos | WhatsApp Business API (enlace `wa.me`) |

## Estructura del repo

```
big-data/
├── web/                  # ⭐ Aplicación Next.js (proyecto activo)
│   └── src/
│       ├── app/          # layout, page, globals.css, sitemap, robots, Header/Footer
│       ├── features/     # un dominio por carpeta: pedido, menu, stock, hero,
│       │                 #   tema, testimonios, faq
│       └── shared/       # transversal: config, formato de moneda, íconos SVG
│
├── index.html            # Versión estática original (legacy, conservada de referencia)
├── app.js                # Lógica de la versión estática original
├── styles.css            # Estilos originales (portados a web/src/app/globals.css)
├── sanguche_milanesa.png # Imagen del producto
└── sanguches_miga.png    # Imagen del producto
```

> La versión estática original (`index.html`, `app.js`, `styles.css`) se conserva
> como referencia. La app que se desarrolla y deploya es la de [`web/`](web/).

### Arquitectura por features

Cada carpeta dentro de [`web/src/features/`](web/src/features/) agrupa todo lo de su
dominio (componentes, hooks, lógica, tipos y datos) en vez de separar por tipo técnico:

| Feature | Responsabilidad |
|---------|-----------------|
| `menu/` | Catálogo: única fuente de verdad de productos y precios |
| `pedido/` | Carrito: steppers, resumen y armado del mensaje de WhatsApp |
| `stock/` | Banner de urgencia con stock simulado en tiempo real |
| `hero/` | Carousel principal milanesa/miga |
| `tema/` | Modo claro/oscuro con persistencia |
| `testimonios/` | Reseñas |
| `faq/` | Preguntas frecuentes |

## Cómo arrancarlo

Requiere Node.js 18.18+ (probado con Node 24).

```bash
cd web
npm install      # solo la primera vez
npm run dev      # desarrollo en http://localhost:3000
```

Otros comandos (desde `web/`):

```bash
npm run build    # build de producción
npm run start    # servir el build de producción
npm run lint     # ESLint
```

## Configuración

| Qué | Dónde |
|-----|-------|
| Número de WhatsApp, nombre del sitio | [web/src/shared/config.ts](web/src/shared/config.ts) |
| Precios y productos | [web/src/features/menu/data/productos.ts](web/src/features/menu/data/productos.ts) |
| Usuario de Instagram | [web/src/shared/config.ts](web/src/shared/config.ts) |
| Dominio público (Open Graph / sitemap / robots) | variable de entorno `NEXT_PUBLIC_SITE_URL` |

En producción, definir el dominio real para que las URLs de SEO sean absolutas:

```
NEXT_PUBLIC_SITE_URL=https://sanguchesdeamin.com
```

Si no se define, usa `http://localhost:3000` como fallback.

## Deploy

Al ser una app Next.js, la opción más directa es [Vercel](https://vercel.com):
importar el repo, fijar el directorio raíz en `web/` y agregar la variable
`NEXT_PUBLIC_SITE_URL`. También funciona en Netlify u otros hosts con soporte de
Next.js. (El deploy a hosting estático por FTP ya no aplica: ahora hay un build step).

## Analítica

Los bloques de Google Analytics 4 y Microsoft Clarity del sitio original estaban
comentados y no se migraron. Para activarlos en Next.js, usar
[`@next/third-parties`](https://nextjs.org/docs/app/guides/third-party-libraries)
(componente `GoogleAnalytics`) en `web/src/app/layout.tsx`.

## SEO

- **SSG**: la página se pre-renderiza estática, todo el contenido es indexable.
- **Metadata API**: title, description y Open Graph por página (se corrigieron los
  typos del HTML original: `"SándwicheLde"` y la imagen OG inexistente).
- **JSON-LD** de `FoodEstablishment` con la oferta de productos.
- **`next/image`** (lazy load + `srcset`) y **`next/font`** (sin requests externos a
  Google Fonts, sin layout shift) para cuidar los Core Web Vitals.
- **`sitemap.xml`** y **`robots.txt`** generados automáticamente.
