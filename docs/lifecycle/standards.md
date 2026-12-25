# Estándares de Ciclo de Vida del Software (Software Lifecycle Standards)

Este documento describe las directrices, estándares de calidad y conexiones arquitectónicas del proyecto JPVS Web.

## 1. Fase de Auditoría y Calidad de Código (Quality & Security Gate)
- **SonarQube CLI (`sonar.exe`):**
  - **Detección de Secretos (`sonar analyze secrets`):** Ningún archivo del repositorio debe exponer credenciales, tokens o contraseñas en texto plano.
  - **Riesgo de Dependencias (`sonar analyze dependency-risks`):** El repositorio debe utilizar un único manejador de paquetes (`npm` con `package-lock.json`), evitando colisiones de lockfiles redundantes. Las dependencias centrales (como `astro`) deben mantenerse en versiones estables sin vulnerabilidades conocidas (CVEs resueltos).
  - **Integración con Antigravity / SonarCloud:** Vinculación al proyecto oficial `naxo16_jpvs-web`.

## 2. Fase de Rendimiento, Accesibilidad y SEO (Lighthouse Standards)
- **Accesibilidad (Meta: 100%):**
  - **Jerarquía de Encabezados (Heading Order):** Las etiquetas `<h1>`, `<h2>`, `<h3>` deben seguir un orden secuencial estricto. Los elementos auxiliares (modales, popups, diálogos) deben usar etiquetas neutras (`<span>`, `<p>`) para no distorsionar el árbol del documento.
  - **Ratio de Contraste (Color Contrast >= 4.5:1 / 3:1):** Botones con fondos luminosos como WhatsApp `#25D366` deben combinarse con texto oscuro de alto contraste (`#0B0F19` / `text-neutral-950 font-extrabold`) alcanzando ratios superiores a 10:1.
- **Rendimiento (Performance >= 90%):**
  - **Optimización de Fuentes y CSS Crítico:** Carga asíncrona no bloqueante de Google Fonts y Material Symbols (`rel="preload"` + `media="print" onload="this.media='all'"`) y CSS crítico inline (`build.inlineStylesheets: 'always'`) para cero recursos bloqueantes del render.
  - **Optimización de Imágenes (LCP / CLS):** Formatos modernos responsivos **WebP** (`<picture>` + `srcset` + `sizes`) con respaldo JPEG, declaración explícita de `width` y `height`, `fetchpriority="high"` + preload WebP responsivo en el hero y `loading="lazy"` debajo del pliegue.
- **SEO, Metadatos e Indexación (Meta: 100%):**
  - **Dominio Canónico Único:** `https://jpvs.cl` (configurado en `astro.config.mjs`, `robots.txt`, `sitemap-index.xml`, `<link rel="canonical">` y `og:url`). El subdominio `www.jpvs.cl` se consolida mediante canonicals estrictos hacia `https://jpvs.cl` y redirección 301 en DNS/Cloudflare para evitar contenido duplicado.
  - **Datos Estructurados Schema.org (JSON-LD `@graph`):** `Plumber` localizado en Cauquenes (Región del Maule, Chile), `WebSite`, `FAQPage` en la landing principal, y `Service` + `BreadcrumbList` en las páginas de detalle de servicios.
  - **Metadatos Sociales y Técnicos:** Open Graph (`es_CL`, `og:image` absoluto en `jpvs.cl`), Twitter Cards (`summary_large_image`), `hreflang="es-CL"`, etiquetas geográficas (`geo.region`, `geo.placename`, `geo.position`), `site.webmanifest`, favicon de marca y `noindex, follow` en `404.astro`.
  - **Sitemap XML y `robots.txt`:** Generación automática mediante `@astrojs/sitemap` con exclusión de `/404`, prioridades diferenciadas y `lastmod`.

## 3. Fase de Conversión y Notificaciones (Conversion Lifecycle)
- **Conversión en Mínimos Clics (Desktop y Móvil):**
  - **Móvil (`< 768px`):** Barra fija inferior ergonómica (*thumb-zone*, compatible con `safe-area-inset-bottom`) con acceso de **1 toque** a WhatsApp directo y Llamada, sin pop-ups que bloqueen la pantalla inicial.
  - **Escritorio (`>= 768px`):** Botón flotante persistente (WhatsApp FAB) en `src/layouts/Layout.astro` con tarjeta interactiva de cotización rápida por especialidad en JavaScript nativo (sin librerías externas), respetando `sessionStorage` (`jpvs_wa_dismissed`) y estado `hidden`/`aria-hidden` cuando está cerrada.
  - **Tarjetas de Servicio y Hero:** Acceso directo en 1 clic a WhatsApp con mensaje prellenado por servicio y teléfono visible (`+56 9 7536 5503`) con botón de copiado rápido en escritorio.

## 4. Fase de Arquitectura Landing Page y Despliegue Universal (Landing Page Routing & Deployment)
- **Arquitectura Landing Page con Anclas (`/#...`):**
  - La portada (`/`) concentra todas las secciones principales (`#hero`, `#sobre-mi`, `#servicios`, `#metodologia`, `#por-que`, `#proyectos`, `#cobertura`, `#faq`, `#contacto`) eliminando páginas duplicadas y canibalización SEO.
  - Navegación en `Navbar.astro` mediante anclas (`/#sobre-mi`, `/#servicios`, `/#metodologia`, `/#proyectos`, `/#faq`, `/#contacto`) con ScrollSpy basado en `IntersectionObserver` y `scroll-margin-top` en CSS (sin `scroll-behavior: smooth` para mantener compatibilidad total con GSAP ScrollTrigger en móviles).
  - Se conservan únicamente las rutas hijas que aportan valor SEO o cumplimiento legal: detalle de servicios (`/servicios/[servicio]/`), páginas legales (`/politicas-de-privacidad/`, `/terminos-y-condiciones/`) y página de error (`404.astro`).
- **Protección, Redirecciones y Contingencia:**
  - Redirecciones 301 en `public/_redirects` desde las antiguas rutas separadas (`/sobre-mi`, `/servicios`, `/metodologia`, `/proyectos`, `/faq`, `/contacto`) hacia sus respectivas anclas en la landing page.
  - Manejador de rutas inexistentes mediante `src/pages/404.astro` (compilado como `dist/404.html`, con `noindex, follow`), garantizando recuperación guiada del usuario.
  - Cabeceras de seguridad HTTP y caché en `public/_headers` aplicables a Cloudflare, Netlify y servidores compatibles (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
  - Al tratarse de un sitio web de servicios comerciales para clientes particulares, no existen rutas privadas de administración ni endpoints que expongan datos de usuarios (principio de privacidad por diseño).
- **Optimización Universal de Despliegue:**
  - Configuración de Astro con `site: 'https://jpvs.cl'`, `output: 'static'`, `build.format: 'directory'` y `trailingSlash: 'ignore'`. Cada ruta genera `dist/[ruta]/index.html`, permitiendo despliegues limpios en Cloudflare Pages/Workers, Vercel, Netlify, GitHub Pages, Apache, Nginx o Docker.
  - Despliegue en **Cloudflare Workers (Static Assets)** mediante `wrangler.jsonc` apuntando `assets.directory` a `./dist` con `html_handling: "auto-trailing-slash"` y `not_found_handling: "404-page"`, evitando el adaptador SSR innecesario y preservando el soporte nativo de `public/_headers`, `public/_redirects` y `dist/404.html`.
