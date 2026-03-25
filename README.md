# 🌍 El norte también vive - Campaña Interactiva de Concientización Ártica

Una página web emocional e interactiva dedicada a la concientización sobre el cambio climático en el Ártico y las comunidades Inuit.

---

## 📋 Descripción del Proyecto

Esta página web combina **diseño emocional**, **interactividad** y **contenido educativo** para transmitir la urgencia del cambio climático ártico. La experiencia visual comunica frialdad mediante colores azules y blancos, mientras que el contenido genera calidez emocional al humanizar la crisis a través de las voces de las comunidades Inuit.

### Características Principales

✅ **7 Secciones Completas:**
1. Hero interactivo con poema clickeable
2. Grid de 4 tarjetas informativas expansibles
3. Sección "Más información" con recursos externos
4. Video embebido responsivo (YouTube)
5. Reflexión final con imagen impactante
6. Footer con animación de nieve
7. Sección propósito con layout zigzag y burbujas flotantes

✅ **Interactividad:**
- Navegación suave entre secciones
- Tarjetas expandibles (click para más detalles)
- Click en poema → navega a sección propósito
- Botón para volver al inicio
- Animaciones de nieve y burbujas

✅ **Diseño Responsivo:**
- Optimizado para desktop (>1024px)
- Tablet (768px - 1024px)
- Móvil (<768px)

✅ **Accesibilidad:**
- Etiquetas ARIA
- Navegación por teclado
- Contraste de colores WCAG AA
- Soporte para lectores de pantalla

✅ **Performance:**
- Lazy loading en imágenes
- Animaciones optimizadas (60fps)
- CSS y JS minificables
- Imágenes desde Unsplash (CDN)

---

## 🚀 Inicio Rápido

### 1. Clonar/Descargar el Proyecto
```bash
cd /ruta/del/proyecto
# Los archivos ya están listos
```

### 2. Servir Localmente
Opción A - Usar Python:
```bash
python -m http.server 8000
# Acceder a: http://localhost:8000
```

Opción B - Usar Node.js (http-server):
```bash
npm install -g http-server
http-server
# Acceder a: http://localhost:8080
```

Opción C - Directamente en el navegador:
```bash
# Abrir index.html en el navegador (funciona sin servidor)
```

---

## 📁 Estructura de Carpetas

```
campañasocial/
├── index.html              # Estructura HTML
├── css/
│   └── styles.css         # Estilos y animaciones CSS
├── js/
│   └── script.js          # Funcionalidad JavaScript
├── assets/
│   └── images/            # Imágenes locales (opcional)
├── README.md              # Este archivo
└── .gitignore             # (Opcional) Archivos a ignorar en Git
```

---

## 🎨 Personalización

### Cambiar Imágenes

Las imágenes actuales vienen de **Unsplash** (CDN público). Para usar imágenes locales:

1. **Descargar imágenes** desde:
   - Unsplash: https://unsplash.com (búsqueda: "Arctic", "Inuit", "climate change")
   - Pexels: https://pexels.com
   - Pixabay: https://pixabay.com

2. **Guardar en** `/assets/images/`

3. **Actualizar en HTML:**
```html
<!-- De esto: -->
<img src="https://images.unsplash.com/photo-..." alt="...">

<!-- A esto: -->
<img src="assets/images/arctic-landscape.jpg" alt="...">
```

### Cambiar Colores

Editar variables CSS en `css/styles.css`:

```css
:root {
    /* Colores Primarios */
    --color-primary-light: #E3F2FD;  /* Azul muy claro */
    --color-primary-medium: #BBDEFB; /* Azul claro */
    --color-primary-dark: #90CAF9;   /* Azul oscuro */
    
    /* Colores Secundarios */
    --color-white: #FFFFFF;
    --color-gray-light: #F5F5F5;
    /* ... más colores */
}
```

### Cambiar Tipografía

Las fuentes se cargan desde **Google Fonts**. Para cambiarlas:

1. Ir a: https://fonts.google.com
2. Seleccionar nuevas fuentes
3. Copiar el link de importación en `index.html`
4. Actualizar las variables en `css/styles.css`

```css
--font-heading: 'Nueva-Fuente', sans-serif;
--font-body: 'Otra-Fuente', sans-serif;
--font-poetic: 'Serif-Fuente', serif;
```

### Cambiar Contenido

Todos los textos están en `index.html`. Simplemente editar:

```html
<h1 class="hero__title">Tu título aquí</h1>
<p class="hero__poem-text">Tu poema aquí</p>
<!-- etc. -->
```

### Video Embebido

Cambiar el video en Sección 4:

```html
<!-- De YouTube: -->
<iframe src="https://www.youtube.com/embed/ID_VIDEO"></iframe>

<!-- O de Vimeo: -->
<iframe src="https://player.vimeo.com/video/ID_VIDEO"></iframe>

<!-- O HTML5 nativo: -->
<video controls>
    <source src="video.mp4" type="video/mp4">
</video>
```

---

## ⚙️ Funcionalidades Detalladas

### 1. Tarjetas Expandibles

**Cómo funciona:**
- Click en la tarjeta → Expande y muestra detalles
- Click nuevamente → Collapsa
- Solo una tarjeta abierta a la vez

**Modificar comportamiento en `js/script.js`:**
```javascript
function toggleCard(card) {
    // ... código ...
}
```

### 2. Animación de Nieve

**Ubicación:** Footer (40 partículas) y Hero (50 partículas)

**Ajustar:**
```javascript
// En initSnowfall():
const snowflakeCount = 40; // Cambiar número de partículas
```

Por CSS, ajustar duración en `styles.css`:
```css
@keyframes snowfall {
    /* Modifica: to { transform: translateY(800px) */
}
```

### 3. Animación de Burbujas

**Ubicación:** Sección Propósito (15 burbujas)

**Ajustar en `js/script.js`:**
```javascript
const bubbleCount = 15; // Cambiar cantidad
const duration = Math.random() * (20 - 10) + 10; // Duración 10-20s
```

### 4. Smooth Scroll

Todas las transiciones de scroll usan `scroll-behavior: smooth`. Para navegadores antiguos, hay fallback en JavaScript.

---

## 📱 Responsive Design

La página se adapta automáticamente a:

| Dispositivo | Breakpoint | Cambios |
|------------|-----------|---------|
| Desktop | > 1024px | Layout completo de 2 columnas |
| Tablet | 768-1024px | Grid de 2 columnas, ajustes tipografía |
| Móvil | < 768px | Grid de 1 columna, tipografía reducida |
| Muy pequeño | < 480px | Espaciado mínimo, tamaños optimizados |

Prueba en DevTools: `F12` → Toggle Device Toolbar (`Ctrl+Shift+M`)

---

## 🔍 SEO y Meta Tags

Actualizar en `index.html`:

```html
<meta name="description" content="Tu descripción SEO">
<meta name="keywords" content="ártico, cambio climático, inuit">
<meta name="author" content="Tu nombre/organización">
```

Para Open Graph (redes sociales):
```html
<meta property="og:title" content="El norte también vive">
<meta property="og:description" content="...">
<meta property="og:image" content="URL-de-imagen">
<meta property="og:url" content="https://tudominio.com">
```

---

## 🧪 Testing y Debugging

### Consola del Navegador
```javascript
// Debug activado en script.js:
logPageInfo(); // Ver información de la página
```

### Performance
1. Abrir DevTools (`F12`)
2. Ir a "Performance" o "Lighthouse"
3. Ejecutar auditoría
4. Analizar resultados

### Accesibilidad
Usar herramienta **axe DevTools** (Chrome/Firefox):
- Extensión: https://www.deque.com/axe/devtools/
- Ejecutar auditoría completa

### Responsividad
- Chrome DevTools: `F12` → `Ctrl+Shift+M`
- Probar en diferentes tamaños

---

## 🌐 Despliegue

### Opción 1: GitHub Pages (Gratis)

1. Crear repositorio en GitHub
2. Subir archivos
3. En Configuración → Elegir "main" como rama
4. Dominio: `https://usuario.github.io/repo`

### Opción 2: Netlify (Gratis + Features Pro)

1. Ir a: https://netlify.com
2. "Drag and drop" la carpeta
3. O conectar GitHub para auto-deploy

### Opción 3: Hosting Pagado

- Bluehost, SiteGround, HostGator (WordPress)
- AWS, Google Cloud, Azure (más control)
- Vercel, Railway (Node.js)

### Certificado SSL (HTTPS)

- GitHub Pages: Automático
- Netlify: Automático
- Hosting regular: Let's Encrypt (gratuito)

---

## 📊 Analytics (Opcional)

Agregar Google Analytics:

```html
<!-- En el <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔒 Seguridad

- ✅ Sin dependencias de NPM (Code vanish faster)
- ✅ Imágenes de CDN confiables (Unsplash)
- ✅ Sin formularios procesados en servidor (aún)
- ✅ Validación de entrada recomendada si se agrega formulario

Para formularios backend, implementar:
- Validación servidor-side
- CSRF tokens
- Rate limiting
- HTTPS obligatorio

---

## 🎯 Mejoras Futuras

- [ ] Formulario de suscripción a newsletter
- [ ] Chat de atención al usuario (Chatbot)
- [ ] Galería de fotos interactiva
- [ ] Mapa interactivo de comunidades Inuit
- [ ] Datos en tiempo real del cambio climático
- [ ] Dark mode toggle
- [ ] Versión en otros idiomas (i18n)
- [ ] App PWA (Progressive Web App)
- [ ] Sistema de comentarios/testimonios
- [ ] Tienda de productos solidarios

---

## 🤝 Créditos

- **Imágenes:** Unsplash (Licencia gratuita)
- **Tipografía:** Google Fonts
- **Iconos:** Font Awesome
- **Inspiración:** Diseño responsivo moderno

---

## 📄 Licencia

Este proyecto está bajo licencia **MIT**. Eres libre de usarlo, modificarlo y distribuirlo.

---

## 📞 Soporte

¿Preguntas o dudas?

- Revisar la sección de **Personalización** arriba
- Consultar documentación:
  - HTML: [MDN Web Docs](https://developer.mozilla.org)
  - CSS: [CSS-Tricks](https://css-tricks.com)
  - JavaScript: [JavaScript.info](https://javascript.info)

---

## ✨ Notas Finales

**Objetivo:** Transmitir frialdad visual pero calidez emocional.

Esta página está diseñada para:
- Educar sobre el cambio climático ártico
- Humanizar la crisis a través de historias Inuit
- Inspirar acciones concretas
- Generar engagement y reflexión

**Recuerda:** El diseño es solo el medio. El mensaje sobre la urgencia de actuar es el fin.

---

**Última actualización:** 20 de marzo de 2026

¡Que esta campaña genere conciencia y cambio! ❄️🌍

---

## 🚀 Quick Commands

```bash
# Servir localmente
python -m http.server 8000

# O con Node.js
npx http-server

# Minificar CSS (si usas herramientas)
cssnano input.css -o output.min.css

# Minificar JS
terser input.js -o output.min.js
```

---
