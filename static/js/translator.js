// Global translator
let currentLanguage = localStorage.getItem('language') || 'es';
let translations = {};

// Cargar traducciones al iniciar
document.addEventListener('DOMContentLoaded', function() {
    initializeTranslator();
});

function initializeTranslator() {
    fetch('/static/js/translations.json')
        .then(response => response.json())
        .then(data => {
            translations = data;
            setupLanguageEventListeners();
            applyTranslation(currentLanguage);
        })
        .catch(err => console.error('Error loading translations:', err));
}

function setupLanguageEventListeners() {
    // Listeners para opciones del topbar
    document.querySelectorAll('.language-option-top').forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });

    // Listeners para opciones del navbar (si las hay)
    document.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
}

function changeLanguage(lang) {
    if (!translations[lang]) return;

    currentLanguage = lang;
    localStorage.setItem('language', lang);
    applyTranslation(lang);

    // Cerrar dropdowns
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.classList.remove('show');
    });
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.classList.remove('show');
    });
}

function applyTranslation(lang) {
    if (!translations[lang]) return;

    const t = translations[lang];

    // Actualizar banderas
    const flagMap = { 'es': '🇪🇸', 'en': '🇬🇧', 'fr': '🇫🇷' };
    const currentFlag = flagMap[lang];

    const flagTopbar = document.getElementById('currentLangFlagTop');
    if (flagTopbar) {
        flagTopbar.textContent = currentFlag;
    }

    const flagNavbar = document.getElementById('currentLangFlag');
    if (flagNavbar) {
        flagNavbar.textContent = currentFlag;
    }

    // Traducir elementos con data-{lang}
    translateElementsWithDataAttributes(lang);

    // Traducir bloques de texto específicos
    translatePageContent(lang, t);

    // Traducir modales de blog
    translateBlogData(lang, t);

    // Establecer idioma HTML
    document.documentElement.lang = lang;
}

function translateElementsWithDataAttributes(lang) {
    document.querySelectorAll(`[data-${lang}]`).forEach(element => {
        // Si el elemento tiene data attributes para todos los idiomas
        if (element.hasAttribute(`data-es`) && element.hasAttribute(`data-en`) && element.hasAttribute(`data-fr`)) {
            const text = element.getAttribute(`data-${lang}`);
            if (text && element.textContent && !element.querySelector('[data-es]')) {
                // Asegurarse de no traduzcan elementos padre que ya tienen traducciones
                const childrenWithData = element.querySelectorAll('[data-es]');
                let hasChildData = false;
                for (let child of childrenWithData) {
                    if (child.parentElement === element) {
                        hasChildData = true;
                        break;
                    }
                }
                if (!hasChildData) {
                    element.textContent = text;
                }
            }
        }
    });
}

function translatePageContent(lang, t) {
    // Traducir el carousel
    const carouselCaptions = document.querySelectorAll('.carousel-caption');

    // Traducir textos del carousel si existen
    const carouselTexts = {
        'uros': {
            title: 'Islas Flotantes del Lago Titicaca',
            subtitle: 'Descubre el Encanto de los Uros'
        },
        'taquile': {
            title: 'Isla Taquile',
            subtitle: 'Vive la Tradición Andina'
        },
        'sillustani': {
            title: 'Chullpas de Sillustani',
            subtitle: 'Historia y Misticismo'
        }
    };

    // Traducir placeholders de formularios
    document.querySelectorAll('[placeholder]').forEach(input => {
        const placeholder = input.getAttribute('placeholder');
        // Intentar traducir placeholders comunes
        if (placeholder === 'Correo electrónico' || placeholder === 'Email') {
            input.setAttribute('placeholder', lang === 'es' ? 'Correo electrónico' : lang === 'en' ? 'Email' : 'E-mail');
        } else if (placeholder === 'Tu correo electrónico') {
            input.setAttribute('placeholder', lang === 'es' ? 'Tu correo electrónico' : lang === 'en' ? 'Your email' : 'Votre email');
        }
    });

    // Traducir botones genéricos
    document.querySelectorAll('button, a.btn').forEach(btn => {
        const text = btn.textContent.trim();

        if (text === 'Reservar Ahora' || text === 'Book Now' || text === 'Réserver Maintenant') {
            btn.textContent = lang === 'es' ? 'Reservar Ahora' : lang === 'en' ? 'Book Now' : 'Réserver Maintenant';
        } else if (text === 'Ver Detalles' || text === 'View Details' || text === 'Voir les Détails') {
            btn.textContent = lang === 'es' ? 'Ver Detalles' : lang === 'en' ? 'View Details' : 'Voir les Détails';
        } else if (text === 'Leer Más →' || text === 'Read More →' || text === 'Lire la Suite →') {
            btn.textContent = lang === 'es' ? 'Leer Más →' : lang === 'en' ? 'Read More →' : 'Lire la Suite →';
        } else if (text === 'Contacto' || text === 'Contact') {
            if (!btn.textContent.includes('Contáctanos')) {
                btn.textContent = lang === 'es' ? 'Contacto' : lang === 'en' ? 'Contact' : 'Contact';
            }
        } else if (text === 'Cerrar' || text === 'Close' || text === 'Fermer') {
            btn.textContent = lang === 'es' ? 'Cerrar' : lang === 'en' ? 'Close' : 'Fermer';
        }
    });

    // Traducir textos de categorías en blog
    document.querySelectorAll('[class*="blog"]').forEach(element => {
        const text = element.textContent.trim();

        if (text === 'Planificación' || text === 'Planning') {
            element.textContent = lang === 'es' ? 'Planificación' : lang === 'en' ? 'Planning' : 'Planification';
        } else if (text === 'Gastronomía' || text === 'Gastronomy') {
            element.textContent = lang === 'es' ? 'Gastronomía' : lang === 'en' ? 'Gastronomy' : 'Gastronomie';
        } else if (text === 'Fotografía' || text === 'Photography') {
            element.textContent = lang === 'es' ? 'Fotografía' : lang === 'en' ? 'Photography' : 'Photographie';
        } else if (text === 'Historia' || text === 'History') {
            element.textContent = lang === 'es' ? 'Historia' : lang === 'en' ? 'History' : 'Histoire';
        } else if (text === 'Presupuesto' || text === 'Budget') {
            element.textContent = lang === 'es' ? 'Presupuesto' : lang === 'en' ? 'Budget' : 'Budget';
        } else if (text === 'Cultura' || text === 'Culture') {
            element.textContent = lang === 'es' ? 'Cultura' : lang === 'en' ? 'Culture' : 'Culture';
        }
    });
}

function translateBlogData(lang, t) {
    if (typeof blogData === 'undefined') return;

    const translations_blog = {
        'mejor-epoca': {
            es: { title: t.blog.mejor_epoca_titulo, category: t.blog.mejor_epoca_categoria },
            en: { title: 'When is the best time to visit Lake Titicaca?', category: 'Planning' },
            fr: { title: 'Quand est la meilleure période pour visiter le Lac Titicaca?', category: 'Planification' }
        },
        'gastronomia': {
            es: { title: t.blog.gastronomia_titulo, category: t.blog.gastronomia_categoria },
            en: { title: 'The flavors of the altiplano: Gastronomic guide to Puno', category: 'Gastronomy' },
            fr: { title: 'Les saveurs de l\'altiplano: Guide gastronomique de Puno', category: 'Gastronomie' }
        },
        'fotografia': {
            es: { title: t.blog.fotografia_titulo, category: t.blog.fotografia_categoria },
            en: { title: 'How to capture the best photos of Lake Titicaca', category: 'Photography' },
            fr: { title: 'Comment capturer les meilleures photos du Lac Titicaca', category: 'Photographie' }
        },
        'chullpas': {
            es: { title: t.blog.chullpas_titulo, category: t.blog.chullpas_categoria },
            en: { title: 'The mystery of the Sillustani Chullpas', category: 'History' },
            fr: { title: 'Le mystère des Chullpas de Sillustani', category: 'Histoire' }
        },
        'presupuesto': {
            es: { title: t.blog.presupuesto_titulo, category: t.blog.presupuesto_categoria },
            en: { title: 'Travel to Puno on a budget: Complete cost guide', category: 'Budget' },
            fr: { title: 'Voyager à Puno avec un budget limité: Guide complet des coûts', category: 'Budget' }
        },
        'festividades': {
            es: { title: t.blog.festividades_titulo, category: t.blog.festividades_categoria },
            en: { title: 'Puno festivities: Calendar of unique celebrations', category: 'Culture' },
            fr: { title: 'Festivités de Puno: Calendrier de célébrations uniques', category: 'Culture' }
        }
    };

    // Actualizar blogData
    Object.keys(translations_blog).forEach(key => {
        if (blogData[key] && translations_blog[key][lang]) {
            blogData[key].title = translations_blog[key][lang].title;
            blogData[key].category = translations_blog[key][lang].category;
        }
    });

    // Traducir botones de blog
    document.querySelectorAll('.blog-read-more').forEach(btn => {
        btn.textContent = lang === 'es' ? 'Leer Más →' : lang === 'en' ? 'Read More →' : 'Lire la Suite →';
    });

    // Traducir títulos de blog en la página
    const blogTitles = document.querySelectorAll('.blog-item h5, .blog-item a.h5');
    const titleMap = {
        '¿Cuándo es la mejor época para visitar el Lago Titicaca?': 'mejor-epoca',
        'Los sabores del altiplano: Guía gastronómica de Puno': 'gastronomia',
        'Cómo capturar las mejores fotos del Lago Titicaca': 'fotografia',
        'El misterio de las Chullpas de Sillustani': 'chullpas',
        'Viajar a Puno con presupuesto: Guía completa de costos': 'presupuesto',
        'Festividades de Puno: Calendario de celebraciones únicas': 'festividades'
    };

    blogTitles.forEach(titleEl => {
        const originalTitle = Object.keys(titleMap).find(key => titleEl.textContent.includes(key));
        if (originalTitle) {
            const key = titleMap[originalTitle];
            if (translations_blog[key] && translations_blog[key][lang]) {
                titleEl.textContent = translations_blog[key][lang].title;
            }
        }
    });
}

// Cuando los modales se abren, asegurar que muestren el idioma correcto
function onBlogModalOpen(articleId) {
    if (typeof blogData !== 'undefined' && blogData[articleId]) {
        const article = blogData[articleId];
        // El contenido ya debería estar traducido desde blogData
    }
}
