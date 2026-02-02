// Language Switcher
let currentLanguage = localStorage.getItem('language') || 'es';
let translations = {};

// Cargar traducciones
fetch('/static/js/translations.json')
    .then(response => response.json())
    .then(data => {
        translations = data;
        initializeLanguageSwitcher();
        applyLanguage(currentLanguage);
    });

function initializeLanguageSwitcher() {
    const languageOptions = document.querySelectorAll('.language-option');

    languageOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    applyLanguage(lang);

    // Cerrar el dropdown
    document.querySelector('.language-toggle').click();
}

function applyLanguage(lang) {
    if (!translations[lang]) return;

    const t = translations[lang];

    // Actualizar bandera en el navbar
    const flagMap = { 'es': '🇪🇸', 'en': '🇬🇧', 'fr': '🇫🇷' };
    document.getElementById('currentLangFlag').textContent = flagMap[lang];

    // Traducir elementos con atributos data-{lang}
    document.querySelectorAll('[data-es][data-en][data-fr]').forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            element.textContent = text;
        }
    });

    // Traducir títulos de blog
    translateBlogTitles(lang);

    // Traducir botones específicos
    translateButtons(lang);

    // Traducir títulos de secciones
    translateSectionTitles(lang);

    // Cambiar dirección si es necesario (aunque no aplica para estos idiomas)
    document.documentElement.lang = lang;
}

function translateBlogTitles(lang) {
    const t = translations[lang];
    if (!t.blog) return;

    // Actualizar títulos de blog dinámicamente
    const blogItems = document.querySelectorAll('.blog-item');
    const blogTitles = {
        'mejor-epoca': t.blog.mejor_epoca_titulo,
        'gastronomia': t.blog.gastronomia_titulo,
        'fotografia': t.blog.fotografia_titulo,
        'chullpas': t.blog.chullpas_titulo,
        'presupuesto': t.blog.presupuesto_titulo,
        'festividades': t.blog.festividades_titulo
    };

    const blogCategories = {
        'mejor-epoca': t.blog.mejor_epoca_categoria,
        'gastronomia': t.blog.gastronomia_categoria,
        'fotografia': t.blog.fotografia_categoria,
        'chullpas': t.blog.chullpas_categoria,
        'presupuesto': t.blog.presupuesto_categoria,
        'festividades': t.blog.festividades_categoria
    };

    // Cambiar datos en blogData para que funcione con modales
    if (typeof blogData !== 'undefined') {
        Object.keys(blogTitles).forEach(key => {
            if (blogData[key]) {
                blogData[key].title = blogTitles[key];
                blogData[key].category = blogCategories[key];
            }
        });
    }

    // Actualizar botones "Leer Más"
    const readMoreButtons = document.querySelectorAll('.blog-read-more');
    readMoreButtons.forEach(btn => {
        btn.textContent = t.blog.leer_mas;
    });
}

function translateButtons(lang) {
    const t = translations[lang];
    if (!t.buttons) return;

    // Botones de reserva en tours
    document.querySelectorAll('.tour-btn').forEach(btn => {
        if (btn.textContent.includes('Reservar') || btn.textContent.includes('Book') || btn.textContent.includes('Réserver')) {
            btn.textContent = t.buttons.reservar;
        }
    });

    // Botones "Ver Detalles" en tours populares
    document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('Ver Detalles') || btn.textContent.includes('View Details') || btn.textContent.includes('Voir')) {
            if (!btn.href.includes('contact')) {
                btn.textContent = t.tours.ver_detalles;
            }
        }
    });
}

function translateSectionTitles(lang) {
    const t = translations[lang];
    if (!t.blog) return;

    // Traducir títulos de secciones usando data attributes
    const sections = {
        'blog-title': t.blog.titulo_blog,
        'blog-subtitle': t.blog.subtitulo_blog,
        'tours-title': t.tours.titulo_tours,
        'tours-subtitle': t.tours.subtitulo_tours
    };

    Object.keys(sections).forEach(key => {
        const elements = document.querySelectorAll(`[data-i18n="${key}"]`);
        elements.forEach(el => {
            el.textContent = sections[key];
        });
    });
}

// Aplicar idioma al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    applyLanguage(currentLanguage);
});
