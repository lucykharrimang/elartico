<!-- 
    GUÍA DE MEJORAS OPCIONALES PARA LA CAMPAÑA ÁRTICA
    Este archivo contiene snippets de código y configuraciones avanzadas
-->

<!-- ====================================
MEJORA 1: MANIFEST PWA (Progressive Web App)
==================================== -->

<!-- Agregar en <head> de index.html -->
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#90CAF9">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">

<!-- Archivo manifest.json: -->
{
  "name": "El norte también vive - Campaña Ártica",
  "short_name": "Ártico",
  "description": "Conciencia sobre el cambio climático en el Ártico",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#90CAF9",
  "scope": "/",
  "icons": [
    {
      "src": "assets/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "assets/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "screenshots": [
    {
      "src": "assets/screenshot-540.png",
      "sizes": "540x720",
      "type": "image/png"
    }
  ]
}

<!-- ====================================
MEJORA 2: SERVICE WORKER (Offline Support)
==================================== -->

<!-- Agregar en script.js: -->
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('✅ SW registrado:', reg))
      .catch(err => console.log('❌ SW error:', err));
  });
}

<!-- Crear archivo: sw.js -->
const CACHE_NAME = 'artico-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/script.js',
  'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Open+Sans:wght@400;500;600&family=Playfair+Display:wght@700;900&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
      .catch(() => new Response('Offline'))
  );
});

<!-- ====================================
MEJORA 3: ANÁLISIS AVANZADO (Google Analytics 4)
==================================== -->

<!-- Agregar en <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
  
  // Eventos personalizados
  gtag('event', 'sección_vista', {
    'section_name': 'hero'
  });
</script>

<!-- ====================================
MEJORA 4: FORMULARIO DE CONTACTO FUNCIONAL
==================================== -->

<!-- HTML en index.html (Nueva sección) -->
<section class="contact-section">
  <form id="contact-form" class="contact-form" action="https://formspree.io/f/TU_ID" method="POST">
    <input type="email" name="email" placeholder="Tu email" required>
    <textarea name="mensaje" placeholder="Tu mensaje" required></textarea>
    <button type="submit" class="btn btn--primary">Enviar</button>
  </form>
</section>

<!-- JavaScript en script.js -->
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  const form = e.target;
  // Formspree maneja el envío automáticamente
});

<!-- ====================================
MEJORA 5: MODO OSCURO (Dark Mode)
==================================== -->

<!-- Agregar en <head> -->
<link rel="stylesheet" href="css/dark-mode.css">

<!-- Archivo: css/dark-mode.css -->
@media (prefers-color-scheme: dark) {
  :root {
    --color-white: #1a1a1a;
    --color-gray-lighter: #2a2a2a;
    --color-gray-darker: #e0e0e0;
  }
  
  body {
    background-color: var(--color-gray-lighter);
    color: var(--color-gray-darker);
  }
}

<!-- Toggle en JavaScript -->
function initDarkMode() {
  const isDark = localStorage.getItem('darkMode') === 'true';
  const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (isDark || prefers) {
    document.documentElement.classList.add('dark-mode');
  }
}

<!-- ====================================
MEJORA 6: GALERÍA DE FOTOS AVANZADA
==================================== -->

<!-- HTML -->
<section class="gallery">
  <h2>Galería Ártica</h2>
  <div class="gallery-grid">
    <img src="img1.jpg" alt="Ártico" class="gallery-item" data-full="img1-full.jpg">
    <!-- más imágenes -->
  </div>
</section>

<!-- JavaScript -->
class Gallery {
  constructor(selector) {
    this.items = document.querySelectorAll(selector);
    this.items.forEach(item => {
      item.addEventListener('click', (e) => this.openLightbox(e));
    });
  }

  openLightbox(e) {
    const fullSrc = e.target.dataset.full;
    const modal = this.createLightboxModal(fullSrc);
    document.body.appendChild(modal);
  }

  createLightboxModal(src) {
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="lightbox">
        <img src="${src}" alt="Imagen ampliada">
        <button class="lightbox-close">×</button>
      </div>
    `;
    div.querySelector('.lightbox-close').addEventListener('click', () => div.remove());
    return div;
  }
}

new Gallery('.gallery-item');

<!-- ====================================
MEJORA 7: CONTADOR DE CLIMA EN TIEMPO REAL
==================================== -->

<!-- HTML -->
<section class="climate-stats">
  <h2>Datos en Vivo del Ártico</h2>
  <div class="stats-grid">
    <div class="stat" id="temp-arctic">Temperatura: --°C</div>
    <div class="stat" id="ice-extent">Extensión de hielo: -- millones km²</div>
    <div class="stat" id="co2-level">CO₂ en atmósfera: -- ppm</div>
  </div>
</section>

<!-- JavaScript (API NOAA o similar) -->
async function fetchClimateData() {
  try {
    const res = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=85&lon=0&appid=API_KEY');
    const data = await res.json();
    document.getElementById('temp-arctic').textContent = `Temperatura: ${data.main.temp}°C`;
  } catch (error) {
    console.error('Error al obtener datos climáticos:', error);
  }
}

<!-- ====================================
MEJORA 8: MAPA INTERACTIVO
==================================== -->

<!-- HTML -->
<section class="map-section">
  <div id="map"></div>
</section>

<!-- Usar Leaflet.js -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

<script>
const map = L.map('map').setView([85, 0], 3); // Ártico

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Marcadores Inuit
const communities = [
  {lat: 70.5, lng: -154, name: 'Utqiagvik'},
  {lat: 67.7, lng: -149, name: 'Barrow'},
  // más comunidades
];

communities.forEach(com => {
  L.marker([com.lat, com.lng])
    .bindPopup(`<h3>${com.name}</h3>`)
    .addTo(map);
});
</script>

<!-- ====================================
MEJORA 9: NEWSLETTER SUBSCRIPTION
==================================== -->

<!-- HTML -->
<section class="newsletter">
  <h2>Mantente informado</h2>
  <form id="newsletter-form" class="newsletter-form">
    <input type="email" placeholder="Tu email" required>
    <button type="submit">Suscribirse</button>
  </form>
</section>

<!-- JavaScript (MailChimp Integration) -->
document.getElementById('newsletter-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = e.target.email.value;
  
  try {
    const res = await fetch('https://domain.us1.list-manage.com/subscribe/post-json?u=ID&id=ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: email })
    });
    
    if (res.ok) {
      alert('✅ ¡Subscripción exitosa!');
      e.target.reset();
    }
  } catch (error) {
    alert('❌ Error en la subscripción');
  }
});

<!-- ====================================
MEJORA 10: ESTADÍSTICAS COMPARTIBLES
==================================== -->

<!-- HTML -->
<div class="share-stats">
  <p>He aprendido {{ stat_count }} datos sobre el cambio climático ártico</p>
  <button onclick="compartirEnTwitter()">Compartir en Twitter</button>
</div>

<!-- JavaScript -->
let statsCount = 0;

function compartirEnTwitter() {
  const texto = `Acabo de aprender sobre el Ártico. ¿Tú también? #ElNorteTambienVive`;
  const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}`;
  window.open(url);
}

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    statsCount++;
    document.querySelector('.share-stats p').textContent = 
      `He aprendido ${statsCount} datos sobre el cambio climático ártico`;
  });
});

<!-- ====================================
MEJORA 11: CERTIFICADO SSL/TLS
==================================== -->

<!-- Si despliega en Netlify/Vercel/GitHub Pages: Automático ✅

Si usa servidor propio:
- Usar Let's Encrypt (GRATIS)
- Comando Certbot:
certbot certonly --standalone -d tudominio.com

- Renovación automática añade en crontab:
0 3 * * * /usr/bin/certbot renew --quiet
-->

<!-- ====================================
MEJORA 12: MINIFICACIÓN Y OPTIMIZACIÓN
==================================== -->

<!-- Minificar CSS en línea (Critical CSS) -->
<style>
  /* Copiar estilos críticos de hero aquí para faster first paint */
  html { scroll-behavior: smooth; }
  body { font-family: 'Open Sans', sans-serif; }
  /* etc */
</style>

<!-- Defer scripts no críticos -->
<script src="js/analytics.js" defer></script>
<script src="js/third-party.js" async></script>

<!-- WebP para imágenes -->
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="">
</picture>

<!-- ====================================
MEJORA 13: TESTING AUTOMATIZADO
==================================== -->

<!-- Usar Playwright/Cypress para e2e testing -->

// tests/homepage.spec.js
import { test, expect } from '@playwright/test';

test('Página carga correctamente', async ({ page }) => {
  await page.goto('http://localhost:8000');
  expect(await page.title()).toContain('El norte también vive');
});

test('Tarjetas se expanden', async ({ page }) => {
  await page.goto('http://localhost:8000');
  const card = page.locator('.card');
  await card.click();
  expect(card).toHaveClass('active');
});

<!-- ====================================
MEJORA 14: INTERNACIONALIZACIÓN (i18n)
==================================== -->

<!-- Agregar en <html> -->
<html lang="es" dir="ltr">

<!-- Crear archivo: i18n.json -->
{
  "es": {
    "hero_title": "¡El norte también vive!",
    "more_info": "Más información"
  },
  "en": {
    "hero_title": "The North also lives!",
    "more_info": "More information"
  },
  "fr": {
    "hero_title": "Le nord vit aussi!",
    "more_info": "Plus d'information"
  }
}

<!-- JavaScript (i18n) -->
const translations = { /* ... */ };
const currentLang = localStorage.getItem('lang') || 'es';

function t(key) {
  return translations[currentLang][key] || key;
}

<!-- ====================================
MEJORA 15: CHATBOT INTELIGENTE
==================================== -->

<!-- Usar Dialogflow / Botpress -->
<script src="https://botpress.cdn..."></script>

<!-- O crear chatbot simple en JS -->
class SimpleBot {
  constructor() {
    this.responses = {
      'hola': 'Hola, soy un bot sobre el Ártico. ¿Qué quieres saber?',
      'inuit': 'Los Inuit son pueblos indígenas del Ártico...',
      'cambio climático': 'El Ártico se calienta 2x más rápido...'
    };
  }

  getResponse(message) {
    const lower = message.toLowerCase();
    for (let key in this.responses) {
      if (lower.includes(key)) {
        return this.responses[key];
      }
    }
    return 'No entiendo esa pregunta. ¿Puedes reformularla?';
  }
}

<!-- ====================================
RESUMEN DE MEJORAS RECOMENDADAS
==================================== -->

NIVEL BÁSICO (Ya implementado):
✅ Diseño responsive
✅ Animaciones CSS
✅ Interactividad JavaScript
✅ Accesibilidad WCAG AA
✅ Performance dashboard

NIVEL INTERMEDIO (Agregar después):
⭕ Dark mode
⭕ SEO avanzado + Schema.org
⭕ Analytics con eventos
⭕ Newsletter subscription
⭕ Social sharing

NIVEL AVANZADO (Proyectos futuros):
⭕ PWA + Service Worker
⭕ Backend (Node.js + MongoDB)
⭕ Datos en tiempo real
⭕ Mapa interactivo
⭕ Chat bot IA
⭕ App móvil nativa

¡Éxito con tu campaña! 🌍❄️
