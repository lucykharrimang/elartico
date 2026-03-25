## 🚀 GUÍA DE DESPLIEGUE - CAMPAÑA ÁRTICA

Instrucciones detalladas para desplegar tu página en diferentes plataformas.

---

## 📋 TABLA DE CONTENIDOS

1. [Despliegue Rápido (Menor que 5 minutos)](#despliegue-rápido)
2. [GitHub Pages](#github-pages)
3. [Netlify](#netlify)
4. [Vercel](#vercel)
5. [Servidor Propio](#servidor-propio)
6. [Configuración de Dominio](#configuración-de-dominio)
7. [HTTPS y Seguridad](#https-y-seguridad)
8. [Monitoreo y Mantenimiento](#monitoreo-y-mantenimiento)

---

## 🏃 DESPLIEGUE RÁPIDO

### Opción A: GitHub Pages (Totalmente Gratis)

**Tiempo:** ~3 minutos

**Pasos:**

1. Crear cuenta en https://github.com (si no tienes)

2. Crear nuevo repositorio:
   - Click en "+" → "New repository"
   - Nombre: `campana-artico` (o lo que prefieras)
   - Descripción: "Campaña interactiva sobre el Ártico"
   - ☐ Public
   - ☐ Add README.md
   - **Crear repositorio**

3. Descargar Git (https://git-scm.com)

4. En terminal, en la carpeta de tu proyecto:
```bash
git init
git add .
git commit -m "Initial commit: Campaña Ártico"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/campana-artico.git
git push -u origin main
```

5. En GitHub, ir a Settings → Pages:
   - Source: "Deploy from a branch"
   - Branch: "main"
   - Folder: "/ (root)"
   - **Save**

6. ¡Esperar 2-3 minutos y listo!
   - URL: `https://tu-usuario.github.io/campana-artico`

**Ventajas:**
- ✅ Hosting gratuito
- ✅ SSL HTTPS automático
- ✅ Dominio gratuito
- ✅ Sin límite de ancho de banda

**Desventajas:**
- ❌ Sitios estáticos solamente
- ❌ Sin bases de datos
- ❌ URL longada

---

### Opción B: Netlify (Más fácil aún)

**Tiempo:** ~2 minutos

**Pasos:**

1. Ir a https://netlify.com

2. Click "Sign up" → "GitHub"
   - Autorizar Netlify en GitHub

3. Click "New site from Git" → "GitHub"
   - Seleccionar repositorio: `campana-artico`
   - Branch: `main`
   - Build command: (dejar vacío)
   - Publish directory: `/` o `.`

4. Click "Deploy site"

5. ¡Listo en segundos!
   - URL: `https://random-name.netlify.app`

**Ventajas:**
- ✅ Interfaz súper intuitiva
- ✅ Deploy automático con Git push
- ✅ SSL HTTPS gratuito
- ✅ Analytics incluido

**Desventajas:**
- ❌ Dominio por defecto no muy bonito

---

## 📘 GITHUB PAGES

### Configuración Completa

**Herramientas necesarias:**
- Cuenta GitHub (gratuita)
- Git instalado

**Instrucciones paso a paso:**

```bash
# 1. Preparar el repositorio local
cd /ruta/a/tu/proyecto

# 2. Inicializar git (si no está hecho)
git init

# 3. Agregar todos los archivos
git add .

# 4. Commit inicial
git commit -m "Campaña Ártica - Primera versión"

# 5. Renombrar rama a main (estándar moderno)
git branch -M main

# 6. Agregar remote origin (reemplazar con TU_USUARIO y REPO_NAME)
git remote add origin https://github.com/TU_USUARIO/campana-artico.git

# 7. Pushing a GitHub
git push -u origin main
```

**Desde GitHub UI:**

1. Ir a tu repositorio
2. Settings (pestaña)
3. Páginas (izquierda)
4. Source: "Deploy from a branch"
5. Seleccionar rama: "main"
6. Seleccionar carpeta: "/ (root)"
7. Save

**Resultado:**
- Dominio: `https://usuario.github.io/campana-artico`

**Cambios futuros:**

Para actualizar, simplemente:
```bash
git add .
git commit -m "Descripción del cambio"
git push
```
GitHub Pages se actualiza automáticamente en 1-2 minutos.

---

### Usar Dominio Personalizado en GitHub Pages

```bash
# 1. Comprar dominio (GoDaddy, Namecheap, etc.)
# Ej: miarctico.com

# 2. Crear archivo CNAME en raíz del proyecto
echo "miarctico.com" > CNAME

# 3. Git push
git add CNAME
git commit -m "Add custom domain"
git push

# 4. En GitHub Settings → Pages:
# Custom domain: miarctico.com

# 5. En tu registrador DNS:
# - Ir a DNS settings
# - Agregar CNAME:
#   Host: www
#   Value: usuario.github.io
```

---

## 🔥 NETLIFY

### Opción 1: Deploy Sin Git (Drag & Drop)

1. Ir a https://netlify.com
2. Sign up
3. **Drag and drop** la carpeta del proyecto
4. ¡Listo en 30 segundos!

### Opción 2: Deploy Con Git (Recomendado)

1. Ir a https://netlify.com
2. Sign up con GitHub
3. "New site from Git"
4. Seleccionar repositorio
5. Deploy settings:
   - Build command: (vacío, es sitio estático)
   - Publish directory: `.` o `/`
6. Click "Deploy"
7. Esperar...
8. Dominio: `https://random.netlify.app` (aleatoria)

### Cómo Cambiar Nombre del Sitio en Netlify

1. Ir a Site dashboard
2. Settings → General
3. "Change site name"
4. Nuevo nombre: `campana-artico` (ejemplo)
5. Nuevo dominio: `campana-artico.netlify.app`

### Agregar Dominio Personalizado a Netlift

1. Ir a Domains
2. "Add custom domain"
3. Ingresar: `miarctico.com`
4. Seguir instrucciones DNS (proporciona Netlify)
5. Esperar propagación (1-48h)

---

## 🟣 VERCEL

### Despliegue en Vercel

1. Ir a https://vercel.com
2. Sign up con GitHub
3. Click "Create"
4. "Import Git Repository"
5. Seleccionar: `campana-artico`
6. Framework preset: "Other" (es HTML puro)
7. Root directory: `./`
8. Environment variables: (none for static)
9. Click "Deploy"
10. Esperar ~1 minuto
11. Dominio: `campana-artico.vercel.app`

**Actualizar con Git Push:**
```bash
git add .
git commit -m "Cambios"
git push
```
Vercel redeploy automáticamente.

---

## 🖥️ SERVIDOR PROPIO

### Opción A: VPS (AWS, DigitalOcean, Linode)

**Requisitos:**
- VPS con Linux (Ubuntu 20.04+ recomendado)
- SSH acceso
- Comando `scp` para transferir files

**Pasos:**

```bash
# 1. Conectar al servidor
ssh usuario@dominio-servidor.com

# 2. Instalar servidor web (Nginx)
sudo apt update
sudo apt install nginx -y

# 3. Ir a carpeta de web
cd /var/www/html

# 4. OPCIÓN A: Clonar desde GitHub
git clone https://github.com/tu-usuario/campana-artico.git
cd campana-artico

# OPCIÓN B: Copiar via SCP desde tu computadora
# (desde tu computadora, no en el servidor)
scp -r /ruta/local/campana-artico usuario@servidor:/var/www/html/

# 5. Configurar Nginx
sudo nano /etc/nginx/sites-available/default
```

**Editar configuración Nginx:**

```nginx
server {
    listen 80;
    server_name miarctico.com www.miarctico.com;
    
    root /var/www/html;
    index index.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
}
```

```bash
# 6. Reiniciar Nginx
sudo systemctl restart nginx

# 7. Verificar status
sudo systemctl status nginx
```

**Resultados:**
- Accesible en: `http://miarctico.com` (sin HTTPS aún)

### Opción B: Shared Hosting (Bluehost, SiteGround, etc.)

1. Comprar hosting
2. Acceder a cPanel
3. File Manager
4. Navegar a `public_html` o `www`
5. Upload todos los archivos via FTP o File Manager
6. Listo

**Herramientas recomendadas:**
- FileZilla (FTP client)
- WinSCP (Windows)
- Cyberduck (Mac)

---

## 🔐 HTTPS Y SEGURIDAD

### Agregar HTTPS a Servidor Propio (Let's Encrypt)

```bash
# 1. Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y

# 2. Obtener certificado (automático con Nginx)
sudo certbot --nginx -d miarctico.com -d www.miarctico.com

# 3. Email para renovación: email@ejemplo.com
# 4. Aceptar términos: Y
# 5. Compartir email: N (opcional)

# 6. Permitir redirección HTTP → HTTPS: Y (recomendado)

# Verificar certificado
sudo certbot certificates

# Renovación automática (ya está programada)
sudo systemctl timer enable certbot.timer
```

**Resultado:**
- HTTPS automático
- Renovación automática cada 90 días

---

## 📧 CONFIGURACIÓN DE DOMINIO

### Paso 1: Comprar Dominio

Opciones:
- GoDaddy (godaddy.com)
- Namecheap (namecheap.com)
- Google Domains (domains.google.com)
- Registro.com (para territorios)

**Búsqueda:**
- `miarctico.com` ($9-15/año)
- `campanaartico.com` ($10-20/año)
- `elnortevive.com` ($15-25/año)

### Paso 2: Apuntar Dominio al Hosting

**Para GitHub Pages:**
```
CNAME: usuario.github.io
```

**Para Netlify:**
```
A record: 75.2.60.5
```
(Netlify proporciona registros exactos)

**Para Vercel:**
```
CNAME: cname.vercel-dns.com
```
(Vercel proporciona registros)

**Para VPS:**
```
A record: tu-ip-servidor
```

**Para cPanel/Shared Hosting:**
- Usar Panel Automático (addon domain)
- O updatear DNS records

### Paso 3: Activar HTTPS

- GitHub Pages: Automático ✅
- Netlify: Automático ✅
- Vercel: Automático ✅
- VPS: Usar Certbot (ver arriba)

---

## 📊 MONITOREO Y MANTENIMIENTO

### Services Automáticos Recomendados

**Uptime Monitoring:**
```
- UptimeRobot.com (gratis)
- Healthchecks.io (gratis)
```

Configurar:
1. Alert si sitio cae
2. Email/Slack notification
3. Checkeo cada 5 minutos

**Performance Monitoring:**

```
- Google PageSpeed Insights
- Lighthouse CI
- GTmetrix
```

**Error Tracking:**

```bash
# Para agregar (opcional)
# https://sentry.io/ (gratis hasta 5k events/mes)
```

### Mantener Actualizado

```bash
# Actualizar repositorio local
git pull

# Ver qué cambió
git log --oneline

# En caso de error, revert
git log --oneline
git revert COMMIT_ID
git push
```

---

## 🆘 TROUBLESHOOTING

### El sitio no aparece después de deploy

**GitHub Pages:**
1. Esperar 5-10 minutos
2. Ir a: https://github.com/usuario/repo/deployments
3. Ver el estado del deploy
4. Check Actions tab para logs

**Netlify:**
1. Ir a: Deploys → Recent deploys
2. Ver logs del error
3. Errores comunes: carpeta mal nombrada, falta index.html

**Vercel:**
1. Ir a: Deployments
2. Click en último deploy
3. Ver output logs

### Dominio no apunta al sitio

1. Verificar DNS propagación: https://mxtoolbox.com
2. Puede tardar 24-48 horas
3. TTL bajo para cambios rápidos
4. Clear cache navegador (Ctrl+Shift+R)

### HTTPS muestra warnings

**Soluciones:**
1. Esperar a que certificado se genere (5-20 min)
2. Clear browser cache
3. Verificar Mixed Content (HTTP content en HTTPS):
   - Cambiar todas las URLs a HTTPS
   - Usar `//` en lugar de `http://`

### Performance lenta

**Checklist:**
1. Comprimir imágenes
2. Lazy loading activo
3. Minificar CSS/JS
4. Usar CDN (Cloudflare gratis)
5. Revisar Google PageSpeed

---

## 📈 POST-LANZAMIENTO

**Primeras 24 horas:**
- [ ] Verificar sitio funciona correctamente
- [ ] Probar en múltiples navegadores
- [ ] Verificar HTTPS
- [ ] Comprobar formularios (si aplica)
- [ ] Monitorear errores
- [ ] Invitar a testing grupo

**Primera semana:**
- [ ] Analizar analytics
- [ ] Recopilar feedback
- [ ] Fijar bugs críticos
- [ ] Optimizar performance
- [ ] Actualizar social media

**Mantenimiento continuo:**
- [ ] Backup semanal
- [ ] Revisar logs
- [ ] Actualizar contenido mensual
- [ ] Monitorear performance trimestral
- [ ] Revisar seguridad semestral

---

## 🎯 RESUMEN RÁPIDO

| Plataforma | Tiempo Setup | Costo | Dominio Gratis | HTTPS |
|-----------|-------------|-------|----------------|-------|
| GitHub Pages | 3 min | $0 | Sí (.github.io) | ✅ |
| Netlify | 2 min | $0/mes* | Sí (.netlify.app) | ✅ |
| Vercel | 3 min | $0/mes | Sí (.vercel.app) | ✅ |
| DigitalOcean | 15 min | $5/mes | No | Con Certbot |
| Shared Hosting | 10 min | $3-10/mes | No | Según plan |

*Podría ser de pago para funciones Pro, pero estático es gratis.

---

## 📞 SOPORTE

**Si hay problemas:**

1. **GitHub Pages**
   - Docs: https://docs.github.com/en/pages
   - Status: https://www.githubstatus.com

2. **Netlify**
   - Docs: https://docs.netlify.com
   - Support: https://app.netlify.com/support

3. **Vercel**
   - Docs: https://vercel.com/docs
   - Support: https://vercel.com/support

4. **Let's Encrypt**
   - Docs: https://certbot.eff.org
   - Community: https://community.letsencrypt.org

---

**¡Tu campaña ártica está lista para vivir en la web! 🌍❄️**

---
