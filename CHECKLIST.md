## ✅ CHECKLIST PRE-LANZAMIENTO

Realizar estas verificaciones ANTES de desplegar la página a producción.

---

## 🔍 CHECKLIST TÉCNICO

### HTML
- [ ] Validar HTML en https://validator.w3.org/
- [ ] Verificar todos los `alt` en imágenes
- [ ] Comprobar enlaces internos (`href="#"`)
- [ ] Revisar meta tags (title, description)
- [ ] Verificar favicon
- [ ] Asegurar semantic HTML (header, main, section, footer)

### CSS
- [ ] Minificar CSS para producción
- [ ] Verificar compatibilidad en navegadores:
  - [ ] Chrome (Versión actual)
  - [ ] Firefox (Versión actual)
  - [ ] Safari (Versión actual)
  - [ ] Edge (Versión actual)
- [ ] Probar responsive en:
  - [ ] Desktop (1920px, 1440px, 1024px)
  - [ ] Tablet (768px)
  - [ ] Móvil (375px, 414px)
- [ ] Verificar contraste de colores (WCAG AA):
  - [ ] Texto sobre fondo
  - [ ] Botones
  - [ ] Enlaces
- [ ] Probar sin CSS (verificar navegabilidad)
- [ ] Revisar animaciones en reducción de movimiento

### JavaScript
- [ ] Minificar JS para producción
- [ ] Verificar que no hay `console.log()` en producción
- [ ] Validar sintaxis con JSLint/ESLint
- [ ] Probar en navegadores antiguos (IE11+, síes necesario)
- [ ] Verificar que funciones se llaman en DOMContentLoaded
- [ ] Probar con JavaScript deshabilitado
- [ ] Revisar memory leaks con DevTools

### Performance
- [ ] Lighthouse Audit: Score > 90
  - [ ] Performance > 85
  - [ ] Accessibility > 90
  - [ ] Best Practices > 85
  - [ ] SEO > 85
- [ ] Time to First Contentful Paint < 2s
- [ ] Cumulative Layout Shift < 0.1
- [ ] Largest Contentful Paint < 2.5s
- [ ] Optimizar imágenes (WebP con fallback)
- [ ] Lazy loading en imágenes activo
- [ ] Gzip compression habilitado
- [ ] Caché de navegador configurado
- [ ] Minificar CSS y JS

### Seguridad
- [ ] HTTPS obligatorio
- [ ] Headers de seguridad:
  - [ ] Content-Security-Policy
  - [ ] X-Frame-Options
  - [ ] X-Content-Type-Options
  - [ ] Strict-Transport-Security
- [ ] Validar entrada en formularios (si existen)
- [ ] No exponer claves API en frontend
- [ ] CORS configurado correctamente
- [ ] Cookies con secure + httpOnly (si aplica)

### Accesibilidad
- [ ] WCAG 2.1 AA compliance verified
- [ ] Navegación por teclado funciona
- [ ] Aria labels en elementos interactivos
- [ ] Focus visible en todos los elementos
- [ ] Colores no son única indicación
- [ ] Videos con captions
- [ ] No hay contenido que parpadea (> 3 veces/seg)
- [ ] Mobile accessibility OK (Touch targets > 48px)

### SEO
- [ ] Title tag único y descriptivo
- [ ] Meta description (120-160 caracteres)
- [ ] H1 único por página
- [ ] Estructura H2-H6 correcta
- [ ] URLs limpias (sin parámetros)
- [ ] Sitemap.xml generado
- [ ] robots.txt configurado
- [ ] Open Graph tags agregados
- [ ] Schema.org/JSON-LD implementado
- [ ] Mobile-friendly verificado

---

## 🎨 CHECKLIST DE CONTENIDO

### Textos
- [ ] Revisar ortografía y gramática
- [ ] Verificar tono de voz consistente
- [ ] Traducciones correctas (si multiidioma)
- [ ] Eliminar placeholders
- [ ] Verificar URLs de referencias

### Imágenes
- [ ] Todas las imágenes optimizadas
- [ ] Alt text descriptivo en todas
- [ ] Formatos apropiados (JPG/PNG/WebP)
- [ ] Tamaños correctos (no cargar 4000px para mostrar 400px)
- [ ] Compresión sin pérdida de calidad
- [ ] Derechos de imagen verificados

### Video
- [ ] Video reproduce sin errores
- [ ] Captions agregados
- [ ] Thumbnail personalizado
- [ ] Fallback para navegadores sin soporte
- [ ] Autoplay deshabilitado (mejor UX)

### Enlaces
- [ ] Links internos funcionan
- [ ] Links externos válidos
- [ ] Verificar que no hay enlaces "en construcción"
- [ ] Links target="_blank" con rel="noopener"

---

## 🚀 CHECKLIST DE DEPLOYMENT

### Pre-Deploy
- [ ] Todos los archivos en carpeta correcta
- [ ] Sin archivos temporales (.swp, .bak, etc)
- [ ] Variables de entorno configuradas
- [ ] Certificado SSL generado/comprado
- [ ] DNS configurado (si dominio nuevo)

### Git y Versionado
- [ ] Local branch actualizado
- [ ] Commits con mensajes descriptivos
- [ ] .gitignore configurado
- [ ] No hay credenciales en repositorio
- [ ] Remote origin apunta a lugar correcto

### Plataforma de Deploy

#### GitHub Pages
- [ ] Repositorio público
- [ ] Branch 'main' o 'gh-pages' configurada
- [ ] Custom domain apunta a GitHub (si aplica)
- [ ] HTTPS habilitado en settings

#### Netlify
- [ ] Proyecto conectado a Git
- [ ] Build settings configurados
- [ ] Environment variables agregadas
- [ ] Domain personalizado configurado
- [ ] Auto-deploy habilitado

#### Vercel
- [ ] Proyecto importado desde Git
- [ ] Build settings correctos
- [ ] Domains configurados
- [ ] Environment variables secretas guardadas

#### Servidor Propio
- [ ] SSH acceso verificado
- [ ] Espacio en disco suficiente (>500MB)
- [ ] Node version compatible (si server)
- [ ] PM2/Forever instalado (para mantener servidor activo)
- [ ] Logs configurados
- [ ] Backup automático programado

### Post-Deploy
- [ ] Sitio accesible desde el dominio
- [ ] HTTPS funciona (no mixed content)
- [ ] Redireción HTTP → HTTPS
- [ ] Páginas cargan completamente
- [ ] No hay errores en consola
- [ ] Analytics inicializado
- [ ] Formularios funcionan (si aplica)
- [ ] Email de confirmación funciona (si aplica)

---

## 📱 CHECKLIST TESTING

### Testing Manual
- [ ] Probar en 3+ navegadores
- [ ] Probar en 3+ dispositivos móviles
- [ ] Verificar botones y links
- [ ] Probar formas completas
- [ ] Probar acciones de usuario principales
- [ ] Velocidad de carga aceptable
- [ ] No hay elementos cortados fuera de pantalla

### Testing Automático (Opcional)
- [ ] Tests unitarios (si aplica)
- [ ] Tests de integración
- [ ] Tests e2e (Selenium, Playwright)
- [ ] Tests de performance
- [ ] Tests de accesibilidad

### Cross-browser Testing
- [ ] Chrome 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Edge 90+
- [ ] Opera 76+

### Device Testing
- [ ] iPhone (6/7/8/X/12/13/14)
- [ ] iPad
- [ ] Samsung Galaxy
- [ ] Píxel
- [ ] Tablets
- [ ] Smartwatch (si aplica)

---

## 📊 CHECKLIST DE ANALYTICS

- [ ] Google Analytics configurado
- [ ] Events tracking agregado
- [ ] Conversión de objetivos definida
- [ ] Código de seguimiento verificado
- [ ] Privacy policy actualizada
- [ ] GDPR cookie consent (si EU)
- [ ] Datos históricos de baseline
- [ ] Monitoreo de performance

---

## 🔐 CHECKLIST DE PRIVACIDAD Y LEGAL

- [ ] Privacy Policy publicada
- [ ] Terms of Service (si aplica)
- [ ] GDPR compliant (si aplica en EU)
- [ ] CCPA compliant (si aplica en CA)
- [ ] Cookie banner implementado
- [ ] Consentimiento antes de tracking
- [ ] No hay datos personales sin consentimiento
- [ ] Declaración de accesibilidad

---

## 📧 CHECKLIST DE COMUNICACIÓN

- [ ] Email de lanzamiento redactado
- [ ] Social media posts programados
- [ ] Press release preparado
- [ ] Stakeholders notificados
- [ ] Partners informados
- [ ] Community managers alerta
- [ ] FAQ preparado
- [ ] Support team entrenado

---

## 🎯 CHECKLIST FINAL (24h antes de launch)

- [ ] Deploy en staging completado
- [ ] QA final realizado
- [ ] Backups actualizados
- [ ] Plan de rollback preparado
- [ ] Monitoreo alertas configuradas
- [ ] Support team listo
- [ ] Documentación actualizada
- [ ] Screenshots para redes sociales
- [ ] Email templates listos
- [ ] Database backed up (si aplica)

---

## 📋 ERRORES COMUNES A EVITAR

❌ **NO HACER:**
- No publicar sin HTTPS
- No testear en móvil
- No optimizar imágenes
- No hacer backup
- No tener plan de rollback
- No revisar links rotos
- No verificar compatibilidad
- No revisar ortografía
- No limpiar codigo temporal
- No documentar cambios

✅ **HACER:**
- Seguir este checklist
- Testear exhaustivamente
- Optimizar todo
- Documentar
- Monitorear después de launch
- Tener plan B
- Revisar con fresh eyes
- Usar herramientas automáticas
- Pedir feedback
- Iterar basado en datos

---

## 🐛 DEBUGGING EN PRODUCCIÓN

Si hay problemas después de lanzar:

1. **Revisar Logs:**
   - Errores de servidor
   - Errores de cliente (DevTools)
   - Errores de red

2. **Recursos útiles:**
   - https://www.downforeveryoneorjustme.com/
   - https://validator.w3.org/
   - https://www.webpagetest.org/
   - Chrome DevTools Performance tab
   - Sentry.io para error tracking

3. **Rollback rápido:**
   - Si Netlify: Revert deploy anterior
   - Si GitHub Pages: Revert push
   - Si servidor: Revert archivos desde backup

4. **Comunicación:**
   - Notificar si es incidente mayor
   - Transparencia sobre ETA de fix
   - Post-mortem después

---

## 📞 CONTACTOS Y RECURSOS

**Reportar Bugs:**
- GitHub Issues (si repo público)
- Email: support@tudominio.com
- Slack channel: #artico-support

**Documentación:**
- README.md (instrucciones)
- CONTRIBUTING.md (si open source)
- Código comentado
- Wikis internas

**Herramientas útiles:**
- https://caniuse.com/ (compatibilidad browser)
- https://tools.pingdom.com/ (performance)
- https://gtmetrix.com/ (speed grade)
- https://pageinsights.pro/ (Google PageSpeed)
- https://accessibilitytest.org/ (a11y testing)

---

**Última revisión:** 20 de marzo de 2026  
**Estado:** Listo para deployment ✅

Si todo está ✅, ¡tu sitio está listo para lanzar al mundo! 🚀

---
