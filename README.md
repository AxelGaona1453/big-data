# Sánguches de Amin

Landing page para un emprendimiento estudiantil de sánguches de miga. Permite a los clientes calcular su pedido y enviarlo directamente por WhatsApp.

## Funcionalidades

- **Calculadora de pedidos** — el usuario elige la cantidad y ve el precio total en tiempo real
- **Integración con WhatsApp** — genera un mensaje pre-armado con el detalle del pedido y abre WhatsApp con un clic
- **Stock simulado** — el inventario baja aleatoriamente cada 15-45 segundos para generar urgencia de compra
- **Modo oscuro / claro** — con persistencia en `localStorage`
- **Diseño mobile-first** — optimizado para celular con breakpoints para desktop (768px+)
- **SEO listo** — meta tags y Open Graph completos; Google Analytics 4 y Microsoft Clarity comentados y listos para activar

## Estructura

```
big-data/
├── index.html          # Estructura y contenido de la página
├── styles.css          # Sistema de diseño completo (variables, componentes, dark mode)
├── app.js              # Lógica: calculadora, WhatsApp, stock, tema
└── sanguches_miga.png  # Imagen del producto
```

## Cómo arrancarlo

No requiere instalación ni servidor. Es un sitio estático puro.

**Opción 1 — abrir directo en el navegador:**

```
Doble clic en index.html
```

**Opción 2 — servidor local (recomendado para desarrollo):**

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .

# Con VS Code
# Instalar extensión "Live Server" y hacer clic en "Go Live"
```

Luego abrir `http://localhost:8000` en el navegador.

**Opción 3 — deploy a producción:**

El sitio puede subirse a cualquier hosting estático sin configuración adicional:
- [Netlify](https://netlify.com) — arrastrar la carpeta al dashboard
- [Vercel](https://vercel.com) — `vercel deploy`
- [GitHub Pages](https://pages.github.com) — subir al repo y activar Pages
- Cualquier hosting compartido (FTP)

## Configuración

Todos los valores ajustables están al inicio de [app.js](app.js):

```js
const WHATSAPP_NUMBER = '5493704269187'; // Número de WhatsApp Business (con código de país)
const PRICE_PER_UNIT = 2000;             // Precio por unidad en ARS
```

Para activar analíticas, descomentar los bloques de Google Analytics 4 y Microsoft Clarity en [index.html](index.html) (líneas 31-57) y reemplazar los IDs de ejemplo por los reales.

Para actualizar el usuario de Instagram, editar el link en el footer de [index.html](index.html).

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Markup | HTML5 semántico |
| Estilos | CSS3 con variables y media queries |
| Lógica | JavaScript vanilla (ES6+) |
| Fuentes | Google Fonts — Inter + Plus Jakarta Sans |
| Pedidos | WhatsApp Business API (enlace `wa.me`) |

Sin frameworks, sin dependencias npm, sin build step.
