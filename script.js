/* ====================================
   SCRIPT PRINCIPAL
   ==================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las funcionalidades
    initSnowfall();
    initCards();
    initMoreInfo();
    initPoem();
    initBubbles();
    initScrollToTop();
    initAccessibility();
});

/* ====================================
   1. ANIMACIÓN DE NIEVE
   ==================================== */

function initSnowfall() {
    const snowfalls = document.querySelectorAll('.snowfall');

    snowfalls.forEach(snowfall => {
        const snowflakeCount = snowfall.closest('.footer') ? 40 : 50;

        for (let i = 0; i < snowflakeCount; i++) {
            createSnowflake(snowfall);
        }
    });
}

function createSnowflake(container) {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');

    const size = Math.random() * (12 - 5) + 5;
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * (15 - 8) + 8; // 8-15 segundos
    const hWave = Math.random() * 100;

    snowflake.style.width = size + 'px';
    snowflake.style.height = size + 'px';
    snowflake.style.left = left + '%';
    snowflake.style.opacity = Math.random() * (0.8 - 0.3) + 0.3;
    snowflake.style.animation = `snowfall ${duration}s linear ${delay}s infinite`;
    snowflake.style.animationDelay = delay + 's';

    // Agregar keyframes dinámicas para oscilación horizontal
    const keyframes = `
        @keyframes snowfall {
            to {
                transform: translateY(800px) translateX(${Math.sin(hWave) * 100}px);
                opacity: 0;
            }
        }
    `;

    if (!document.querySelector(`style[data-snowflake-${duration}]`)) {
        const style = document.createElement('style');
        style.setAttribute(`data-snowflake-${duration}`, 'true');
        style.textContent = keyframes;
        document.head.appendChild(style);
    }

    container.appendChild(snowflake);

    // Remover al terminar la animación para evitar memory leak
    setTimeout(() => {
        snowflake.remove();
        createSnowflake(container);
    }, (duration + delay) * 1000);
}

/* ====================================
   2. INTERACTIVIDAD DE TARJETAS
   ==================================== */

function initCards() {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            toggleCard(card);
        });

        // Accesibilidad: permitir abrir con Enter o Espacio
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard(card);
            }
        });

        // Hacer tarjetas focusables
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');
    });
}

function toggleCard(card) {
    const details = card.querySelector('.card__details');
    const isActive = card.classList.contains('active');

    // Cerrar otras tarjetas abiertas
    document.querySelectorAll('.card.active').forEach(activeCard => {
        if (activeCard !== card) {
            activeCard.classList.remove('active');
            activeCard.setAttribute('aria-expanded', 'false');
        }
    });

    // Alternar la tarjeta actual
    if (isActive) {
        card.classList.remove('active');
        card.setAttribute('aria-expanded', 'false');
    } else {
        card.classList.add('active');
        card.setAttribute('aria-expanded', 'true');
        // Scroll suave hacia la tarjeta
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/* ====================================
   3. SECCIÓN MÁS INFORMACIÓN
   ==================================== */

function initMoreInfo() {
    const toggleBtn = document.getElementById('info-toggle');
    const content = document.getElementById('info-content');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                content.hidden = true;
                toggleBtn.setAttribute('aria-expanded', 'false');
            } else {
                content.hidden = false;
                toggleBtn.setAttribute('aria-expanded', 'true');
                content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        // Accesibilidad: permitir con Enter
        toggleBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                toggleBtn.click();
            }
        });
    }
}

/* ====================================
   4. NAVEGACIÓN DESDE POEMA
   ==================================== */

function initPoem() {
    const poem = document.querySelector('.hero__poem');

    if (poem) {
        poem.addEventListener('click', () => {
            const purposeSection = document.getElementById('purpose');
            purposeSection.scrollIntoView({ behavior: 'smooth' });
        });

        // Accesibilidad: permitir con Enter
        poem.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                poem.click();
            }
        });
    }
}

/* ====================================
   5. ANIMACIÓN DE BURBUJAS
   ==================================== */

function initBubbles() {
    const bubblesContainer = document.querySelector('#purpose .bubbles');

    if (bubblesContainer) {
        const bubbleCount = 15;

        for (let i = 0; i < bubbleCount; i++) {
            createBubble(bubblesContainer, i);
        }
    }
}

function createBubble(container, index) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');

    const size = Math.random() * (80 - 20) + 20; // 20-80px
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * (20 - 10) + 10; // 10-20 segundos

    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = left + '%';
    bubble.style.bottom = '-' + size + 'px';
    bubble.style.opacity = Math.random() * (0.7 - 0.2) + 0.2;
    bubble.style.animation = `float-up ${duration}s ease-in infinite ${delay}s`;

    container.appendChild(bubble);

    // Remover y recrear para animación continua
    setTimeout(() => {
        bubble.remove();
        createBubble(container, index);
    }, (duration + delay) * 1000);
}

/* ====================================
   6. BOTÓN VOLVER AL INICIO
   ==================================== */

function initScrollToTop() {
    const scrollToHeroBtn = document.getElementById('scroll-to-hero');

    if (scrollToHeroBtn) {
        scrollToHeroBtn.addEventListener('click', () => {
            const hero = document.getElementById('hero');
            hero.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

/* ====================================
   7. MEJORAS DE ACCESIBILIDAD
   ==================================== */

function initAccessibility() {
    // Detectar modo oscuro preferido
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        console.log('Modo oscuro detectado - considerar tema alternativo');
    }

    // Skip link para navegación directa
    createSkipLink();
}

function createSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#hero';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Ir al contenido principal';

    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #000;
        color: white;
        padding: 8px;
        z-index: 100;
        text-decoration: none;
        border-radius: 0 0 4px 0;
    `;

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);
}

/* ====================================
   8. LAZY LOADING MEJORADO
   ==================================== */

function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[loading="lazy"]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.removeAttribute('loading');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

/* ====================================
   9. EFECTO SMOOTH SCROLL ALTERNATIVO
   (Para navegadores que no soportan scroll-behavior)
   ==================================== */

function smoothScroll(target) {
    setTimeout(() => {
        if ('scrollBehavior' in document.documentElement.style) {
            target.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Fallback para navegadores antiguos
            smoothScrollFallback(target);
        }
    }, 100);
}

function smoothScrollFallback(target) {
    const start = window.scrollY || window.pageYOffset;
    const end = target.getBoundingClientRect().top + start;
    const distance = end - start;
    const duration = 1000;
    let start_time = null;

    function animation(currentTime) {
        if (start_time === null) start_time = currentTime;
        const elapsed = currentTime - start_time;
        const progress = Math.min(elapsed / duration, 1);
        const ease = easeInOutQuad(progress);

        window.scrollTo(0, start + distance * ease);

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

/* ====================================
   10. PERFORMANCE: THROTTLE/DEBOUNCE
   ==================================== */

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ====================================
   11. EFECTO PARALLAX OPCIONAL
   ==================================== */

function initParallax() {
    const heroImage = document.querySelector('.hero__image');

    if (heroImage && 'IntersectionObserver' in window) {
        window.addEventListener('scroll', throttle(() => {
            const rect = heroImage.getBoundingClientRect();
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);

            if (scrollPercent > -1 && scrollPercent < 2) {
                heroImage.style.transform = `translateY(${scrollPercent * 50}px)`;
            }
        }, 16)); // ~60fps
    }
}

// Llamar a parallax
initParallax();

/* ====================================
   12. INFORMACIÓN DE CONTACTO (DEBUG)
   ==================================== */

function logPageInfo() {
    console.log('=== Página Ártico Cargada ===');
    console.log('Secciones:', {
        hero: document.getElementById('hero'),
        cards: document.getElementById('cards'),
        moreInfo: document.getElementById('more-info'),
        video: document.getElementById('video'),
        reflection: document.getElementById('reflection'),
        footer: document.getElementById('footer'),
        purpose: document.getElementById('purpose')
    });
    console.log('Performance:', {
        loadTime: performance.now() + 'ms',
        timing: performance.getEntriesByType('navigation')[0]
    });
}

// Descomentar para debug en consola
// logPageInfo();

/* ====================================
   13. DETECCIÓN DE NAVEGADOR
   ==================================== */

function detectBrowser() {
    const ua = navigator.userAgent;

    if (ua.includes('Firefox')) {
        return 'Firefox';
    } else if (ua.includes('Chrome')) {
        return 'Chrome';
    } else if (ua.includes('Safari')) {
        return 'Safari';
    } else if (ua.includes('Edge')) {
        return 'Edge';
    }
    return 'Unknown';
}

console.log('Navegador detectado:', detectBrowser());

/* ====================================
   14. MODAL ALTERNATIVO (Si se necesita)
   ==================================== */

function createModal(title, content, onClose) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal__overlay"></div>
        <div class="modal__content">
            <button class="modal__close" aria-label="Cerrar">×</button>
            <h3>${title}</h3>
            <div>${content}</div>
        </div>
    `;

    const closeBtn = modal.querySelector('.modal__close');
    const overlay = modal.querySelector('.modal__overlay');

    [closeBtn, overlay].forEach(el => {
        el.addEventListener('click', () => {
            modal.remove();
            onClose && onClose();
        });
    });

    document.body.appendChild(modal);
    return modal;
}

/* ====================================
   15. DETECCIÓN DE RED (Service Worker Ready)
   ==================================== */

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // El registro de Service Worker iría aquí
        // navigator.serviceWorker.register('/sw.js');
    });
}

/* ====================================
   16. ENVÍO DE FORMULARIOS (Futuro)
   ==================================== */

function handleFormSubmit(formElement, endpoint) {
    formElement.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(formElement);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                console.log('Formulario enviado exitosamente');
                alert('¡Gracias por tu interés! Nos pondremos en contacto pronto.');
                formElement.reset();
            } else {
                console.error('Error en el servidor');
                alert('Hubo un error. Por favor, intenta más tarde.');
            }
        } catch (error) {
            console.error('Error de red:', error);
            alert('Error de conexión. Por favor, verifica tu internet.');
        }
    });
}

/* ====================================
   17. ESTADÍSTICAS DE USO (OPCIONAL)
   ==================================== */

function trackPageMetrics() {
    // Tiempo de carga
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('⏱️ Tiempo de carga de página:', pageLoadTime, 'ms');
    });

    // Secciones visitadas
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log('📍 Sección visible:', entry.target.id);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

trackPageMetrics();

/* ====================================
   18. MENÚ DE NAVEGACIÓN (OPCIONAL)
   ==================================== */

function initNavigation() {
    // Si se agrega un menú navegable más adelante
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

initNavigation();

/* ====================================
   19. DARK MODE (FUTURO)
   ==================================== */

function initDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.documentElement.classList.add('dark-mode');
                localStorage.setItem('darkMode', 'true');
            } else {
                document.documentElement.classList.remove('dark-mode');
                localStorage.setItem('darkMode', 'false');
            }
        });

        // Restaurar preferencia guardada
        const isDarkMode = localStorage.getItem('darkMode') === 'true';
        if (isDarkMode) {
            darkModeToggle.checked = true;
            document.documentElement.classList.add('dark-mode');
        }
    }
}

// initDarkMode(); // Descomentar si se implementa

console.log('✅ Scripts inicializados correctamente');
