# 🚀 INICIO RÁPIDO - CAMPAÑA ÁRTICA

Tu página web de concientización sobre el Ártico está **100% lista para usar**. Sigue estos pasos para verla en acción.

---

## ⚡ 30 SEGUNDOS PARA VERLO FUNCIONANDO

### Opción 1: Abrir Directamente (Más Fácil)

```bash
# Navega a la carpeta y abre index.html en tu navegador
open index.html    # Mac
start index.html   # Windows
xdg-open index.html # Linux
```

**¡Listo!** La página funciona completamente sin servidor.

---

### Opción 2: Servir Localmente (Recomendado para Testing)

**Con Python instalado:**
```bash
cd /ruta/a/campana-artico
python -m http.server 8000
# Abre http://localhost:8000 en tu navegador
```

**Con Node.js:**
```bash
npm install -g http-server
http-server
# Abre http://localhost:8080
```

---

## 📁 QUÉ TIENES

```
campana-artico/
├── 📄 index.html           ← Tu página web (abre aquí)
├── 🎨 css/styles.css       ← Estilos y animaciones
├── ⚙️  js/script.js        ← Interactividad JavaScript
├── 📚 README.md            ← Documentación completa
├── 🚀 DEPLOYMENT.md        ← Guía para publicar online
├── ✅ CHECKLIST.md         ← Antes de lanzar
└── 💡 MEJORAS_OPCIONALES.md ← Features avanzadas
```

---

## 🎯 PRÓXIMOS PASOS

### 1️⃣ Personalizar (5-10 minutos)

**Cambiar textos:**
- Abre `index.html` con tu editor
- Busca y cambia cualquier texto
- Guarda y recarga la página

**Cambiar colores:**
- Abre `css/styles.css`
- Busca `:root {`
- Modifica los colores hexadecimales (#E3F2FD, etc.)

**Cambiar imágenes:**
- Actualmente usa URLs de Unsplash
- Para usar tus propias imágenes:
  1. Guarda imágenes en `assets/images/`
  2. En `index.html`, reemplaza URLs

### 2️⃣ Publicar Online (Menos de 5 minutos)

**Opción A: GitHub Pages (Gratis + Fácil)**
```bash
# 1. Crea cuenta en github.com
# 2. Crea repo llamado "campana-artico"
# 3. En terminal:
git init
git add .
git commit -m "Campaña Ártica"
git branch -M main
git remote add origin https://github.com/TU_USER/campana-artico.git
git push -u origin main

# 4. En GitHub → Settings → Pages → Deploy from main
# 5. ¡Listo! URL: https://tu-usuario.github.io/campana-artico
```

**Opción B: Netlify (Aún más fácil)**
- Ve a https://netlify.com
- Drag & drop la carpeta
- ¡Publicado en 1 minuto!

Ver detalles en `DEPLOYMENT.md`

---

## 🎨 CARACTERÍSTICAS INCLUIDAS

✅ **7 Secciones Completas:**
- Hero con poema interactivo
- Grid de 4 tarjetas expandibles
- Sección "Más información" con recursos
- Video embebido
- Reflexión final
- Footer con animación de nieve
- Sección propósito con burbujas flotantes

✅ **Interactividad:**
- Click en poema → Navega a sección propósito
- Click en tarjetas → Expande/collapsa información
- Animaciones suaves
- Smooth scroll

✅ **Responsive:**
- Desktop, tablet y móvil
- Optimizado para todos tamaños

✅ **Accesible:**
- WCAG AA compatible
- Navegación por teclado
- Aria labels

---

## 🔧 PERSONALIZACIÓN COMUN

### Cambiar Video

En `index.html`, busca:
```html
<iframe src="https://www.youtube.com/embed/5lKm4EEsLQ0">
```

Reemplaza `5lKm4EEsLQ0` con el ID de tu video.
Para obtener el ID: youtube.com/watch?v=**AQUI_ESTA_ID**

### Cambiar Textos

Proyecto de variables de CSS. Todo se ve en el archivo:
```
:root {
    --font-heading: 'Montserrat', sans-serif;
    --font-body: 'Open Sans', sans-serif;
    --color-primary-dark: #90CAF9;
    ...
}
```

### Agregar Más Tarjetas

En `index.html`, copia un `<article class="card">` y modifica.

### Cambiar Animación de Nieve

En `css/styles.css`, busca `@keyframes snowfall` y ajusta.

---

## 📞 SI TIENES PREGUNTAS

**Documentación completa:**
- `README.md` - Guía de personalización
- `DEPLOYMENT.md` - Cómo publicar
- `CHECKLIST.md` - Pre-lanzamiento
- `MEJORAS_OPCIONALES.md` - Features avanzadas

**Herramientas útiles:**
- Chrome DevTools (`F12`) - Debug
- https://validator.w3.org/ - Validar HTML
- https://jsfiddle.net/ - Test código

---

## 🌍 LANZAR ONLINE

### 3 Opciones, de más fácil a más potente:

| Opción | Tiempo | Costo | Dificultad |
|--------|--------|-------|-----------|
| **Netlify (Mejor relación)** | 1 min | $0 | ⭐ |
| **GitHub Pages** | 3 min | $0 | ⭐⭐ |
| **Dominio personalizado** | 5 min | $2-10/año | ⭐⭐ |

Ver instrucciones detalladas en `DEPLOYMENT.md`

---

## ✨ CASOS DE USO

Puedes usar esta plantilla para:

- 🌍 Campañas de conciencia ambiental
- 📚 Educación y documentales
- 🤝 Organizaciones sin fines de lucro
- 🎯 Portafolios temáticos
- 📣 Movimientos sociales
- 🎓 Proyectos académicos

---

## 📋 CHECKLIST RÁPIDO

- [ ] Abrir `index.html` en navegador
- [ ] Revisar que todo se ve bien
- [ ] Cambiar textos según necesites
- [ ] Cambiar imágenes (Unsplash o propias)
- [ ] Cambiar video
- [ ] Minificar CSS/JS (opcional)
- [ ] Publicar en GitHub Pages / Netlify
- [ ] Compartir en redes sociales
- [ ] Recopilar feedback
- [ ] Iterar

---

## 🎁 BONUSES INCLUIDOS

✨ Soporte para modo oscuro (en MEJORAS_OPCIONALES.md)
✨ PWA setup (Progressive Web App)
✨ Analytics Google integrado
✨ SEO optimizado
✨ i18n ready (multiidioma)

---

## 🎯 TU PRÓXIMO PASO

1. **Abre `index.html`** → Visualiza tu página
2. **Lee `README.md`** → Entiende cómo personalizar
3. **Sigue `DEPLOYMENT.md`** → Publica online
4. **Usa `CHECKLIST.md`** → Antes de lanzar

---

## 🚀 ¿LISTO?

```bash
# Paso 1: Ver la página
open index.html  # O usa tu navegador

# Paso 2: Personalizar
# Edita archivos según necesites

# Paso 3: Publicar
# Sigue instrucciones en DEPLOYMENT.md
```

---

**¡Tu campaña ártica está lista para cambiar el mundo!** 🌍❄️

Cualquier duda, revisa los documentos incluidos o consulta https://developer.mozilla.org

---

**Versión:** 1.0.0  
**Última actualización:** 20 de marzo de 2026  
**Estado:** ✅ Listo para producción
