# CLAUDE.md

Este archivo proporciona orientación a Claude Code (claude.ai/code) al trabajar con código en este repositorio.

## Descripción del Proyecto

**KHARIM EXPEDITION** - Agencia de turismo en Puno, Perú especializada en tours al Lago Titicaca.

- **Framework**: Django 5.2.7
- **Base de Datos**: SQLite3
- **Localización**: Español (Perú) - `es-pe`, zona horaria `America/Lima`
- **Multiidioma**: Sistema de traducción Django i18n (Español/Inglés)
- **Entorno Python**: Entorno virtual en `.venv/`

## Comandos de Desarrollo

### Configuración del Entorno
```bash
# Activar entorno virtual (Windows WSL)
source .venv/Scripts/activate

# O en Linux/Mac
source .venv/bin/activate
```

### Ejecución del Servidor
```bash
# Servidor de desarrollo estándar
.venv/Scripts/python.exe manage.py runserver

# Con host/puerto específico (para acceso en red)
.venv/Scripts/python.exe manage.py runserver 0.0.0.0:8000
```

### Operaciones de Base de Datos
```bash
# Crear migraciones
.venv/Scripts/python.exe manage.py makemigrations

# Aplicar migraciones
.venv/Scripts/python.exe manage.py migrate

# Verificar estado de Django
.venv/Scripts/python.exe manage.py check
```

### Gestión de Aplicaciones
```bash
# Crear nueva aplicación Django
.venv/Scripts/python.exe manage.py startapp <nombre_app>
```

### Gestión de Traducciones
```bash
# Compilar archivos de traducción (.po → .mo)
.venv/Scripts/python.exe -c "import polib; po = polib.pofile('locale/en/LC_MESSAGES/django.po'); po.save_as_mofile('locale/en/LC_MESSAGES/django.mo')"

# O usando Django (requiere gettext instalado)
.venv/Scripts/python.exe manage.py compilemessages
```

## Arquitectura

### Estructura de Enrutamiento de URLs
El proyecto usa el patrón de namespacing de URLs de Django:

```
yushiro/urls.py (principal)
├── /admin/           → Admin de Django
├── /                 → core.urls (index, about, testimonials)
├── /tours/           → tours.urls (destinations, salidas_diarias)
├── /packages/        → packages.urls (lista de paquetes)
├── /blog/            → blog.urls
└── /contact/         → contact.urls
```

Cada app usa `app_name` en su `urls.py` para búsquedas inversas de URLs:
- `core:index`, `core:about`, `core:testimonials`
- `packages:list`
- etc.

### Arquitectura de Templates
- **Template Base**: `templates/base.html` - Todas las páginas extienden de esta
- **Includes**: Componentes reutilizables en `templates/includes/`
  - `topbar.html` - Barra superior de contacto
  - `logo.html` - Sección de logo
  - `navbar.html` - Navegación principal
  - `footer.html` - Pie de página
- **Herencia de Templates**: Usa `{% extends 'base.html' %}` y `{% block content %}`
- **Archivos Estáticos**: Cargados con `{% load static %}` y `{% static 'ruta' %}`

### Estado Actual de Modelos de Datos
⚠️ **Importante**: El proyecto actualmente **NO tiene modelos de base de datos definidos**. Todos los datos están hardcodeados en las vistas:

- **Paquetes**: 6 paquetes turísticos hardcodeados en `packages/views.py:package_list()`
  - Campos: id, titulo, destino, duracion, presupuesto, descripcion, imagen, personas_min/max, rating, reviews, precio
  - Categorías: Económico, Estándar, Premium, Lujo
  - Duraciones: 1-4 días

- **Archivos de modelos existen pero están vacíos**: `core/models.py`, `tours/models.py`, `packages/models.py`, `blog/models.py`, `contact/models.py`

### Configuración de Archivos Estáticos
```python
# settings.py
STATIC_URL = 'static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
```

En modo desarrollo, los archivos estáticos se sirven mediante:
```python
# yushiro/urls.py
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])
```

### Stack Frontend
- **Framework CSS**: Bootstrap 4.4.1
- **Iconos**: Font Awesome 5.10.0
- **Fuentes**: Google Fonts (Poppins)
- **Librerías JS**: jQuery, Owl Carousel, Tempus Dominus, intl-tel-input 19.5.6
- **Assets Personalizados**: `css/custom.css`, `css/logo.css`, `js/main.js`
- **Selector de Teléfono**: intl-tel-input para formularios con código de país

### Sistema de Traducción (i18n)
El proyecto implementa traducción multiidioma usando Django i18n:

**Idiomas soportados:**
- Español (es) - Idioma por defecto
- Inglés (en)

**Archivos de traducción:**
- `locale/en/LC_MESSAGES/django.po` - Archivo fuente de traducciones
- `locale/en/LC_MESSAGES/django.mo` - Archivo compilado (binario)

**Uso en templates:**
```django
{% load i18n %}
{% translate "Texto a traducir" %}
{% trans "Texto corto" %}
```

**URLs multiidioma:**
- `/es/` - Versión en español
- `/en/` - Versión en inglés

### Integración con WhatsApp
El sitio incluye **tres puntos de contacto con WhatsApp**:

1. **Botón flotante** (en todas las páginas):
   - Mensaje traducido según idioma
   - Ubicación: `base.html:128`

2. **Formulario de cotización** (en modales de tours):
   - Envía datos del formulario a WhatsApp
   - Ubicación: `index.html` y `salidas_diarias.html`
   - Incluye: nombre, email, teléfono, fecha, personas, comentarios
   - Formato de mensaje personalizado según tour seleccionado

3. **Número de contacto**: `+51 963 366 849`

## Patrones de Desarrollo Clave

### Creación de Nuevas Vistas
Todas las vistas actuales son vistas basadas en funciones (FBV):
```python
from django.shortcuts import render

def nombre_vista(request):
    context = {}
    return render(request, 'template.html', context)
```

### Agregar Nuevas Apps
Al crear una nueva aplicación:
1. Ejecutar comando `startapp`
2. Agregar a `INSTALLED_APPS` en `settings.py`
3. Crear `urls.py` con namespace `app_name`
4. Incluir en el `yushiro/urls.py` principal
5. Crear templates y vistas

### Trabajar con Templates
- Todos los templates deben extender de `base.html`
- Usar `{% block title %}` para títulos de página
- Usar `{% block content %}` para contenido principal
- Usar `{% block extra_css %}` y `{% block extra_js %}` para assets específicos de página
- **Siempre cargar i18n**: `{% load i18n %}` al inicio del template para traducciones
- **Usar {% translate %}** para textos que necesiten traducción

### Sistema de Modales de Tours
Ambos `index.html` y `salidas_diarias.html` comparten la misma estructura de modal:

**Pestañas del modal:**
1. **Itinerario** - Horarios y actividades del tour
2. **Incluye** - Lista de servicios incluidos
3. **Fotos** - Galería de imágenes
4. **Cotizar** - Formulario completo de cotización

**Formulario de cotización incluye:**
- Nombre Completo
- Email
- WhatsApp (con selector internacional de país)
- Número de Personas
- Fecha Preferida
- Horario Preferido (Mañana/Tarde/Flexible)
- Comentarios o Requerimientos Especiales
- Cálculo automático de precio total
- Envío a email + apertura de WhatsApp con datos

**Botón de acción:**
- Español: "Cotizar Ahora"
- Inglés: "Get Quote Now"

## Notas Importantes

1. **Seguridad**: La `SECRET_KEY` está expuesta en settings.py - cambiar antes de producción
2. **Modo Debug**: Actualmente `DEBUG = True` - debe ser False en producción
3. **Allowed Hosts**: Lista vacía - configurar para despliegue en producción
4. **Sin Migraciones**: No existen migraciones de base de datos aún, indica que los modelos necesitan ser creados
5. **Datos Hardcodeados**: Paquetes turísticos y otro contenido está hardcodeado en vistas - debe migrarse a modelos de base de datos
6. **Multiidioma**: Sistema de traducción implementado (español/inglés) usando Django i18n
7. **Dependencia de polib**: Se usa `polib` para compilar traducciones sin necesidad de gettext
8. **Sistema de Cotización**: Unificado en ambas páginas principales con formulario completo

## Estructura del Proyecto
```
django-yushiro/
├── yushiro/          # Configuración principal del proyecto
├── core/             # Página de inicio, sobre nosotros, testimonios
├── tours/            # Páginas de tours/destinos
├── packages/         # Paquetes turísticos (datos hardcodeados)
├── blog/             # Funcionalidad de blog
├── contact/          # Página de contacto
├── templates/        # Templates globales (base, includes)
│   ├── base.html     # Template base con i18n y WhatsApp flotante
│   ├── index.html    # Página principal con modal de cotización
│   ├── salidas_diarias.html  # Tours diarios con modal unificado
│   └── includes/     # Componentes reutilizables
├── static/           # CSS, JS, imágenes, librerías
├── locale/           # Archivos de traducción
│   └── en/
│       └── LC_MESSAGES/
│           ├── django.po   # Archivo fuente de traducciones
│           └── django.mo   # Archivo compilado
└── db.sqlite3        # Base de datos SQLite
```

## Historial de Cambios Recientes

### 2026-01-12 - Sistema de Traducción e Integración WhatsApp
- ✅ Implementado sistema de traducción Django i18n (español/inglés)
- ✅ Traducido completamente el modal de tours y formulario de cotización
- ✅ Agregado selector internacional de teléfono (intl-tel-input)
- ✅ Unificado sistema de cotización en `index.html` y `salidas_diarias.html`
- ✅ Integración completa con WhatsApp (botón flotante + formulario)
- ✅ Botón flotante de WhatsApp traducido según idioma
- ✅ Mensajes de WhatsApp personalizados según tour seleccionado
- ✅ Compilación de traducciones usando polib
- ✅ Todos los textos del modal traducidos:
  - Tipo de Servicio / Service Type
  - Descripción / Description
  - Itinerario / Itinerary
  - Incluye / Includes
  - Fotos / Photos
  - Cotizar / Get a Quote
  - Formulario completo de cotización en ambos idiomas
