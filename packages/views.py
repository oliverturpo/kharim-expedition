from django.shortcuts import render

def package_list(request):
    """Vista de la página de paquetes turísticos"""

    # Datos de paquetes
    packages = [
        {
            'id': 1,
            'titulo': 'Islas Flotantes - Tour Clásico',
            'destino': 'Islas Uros',
            'duracion': '1',
            'presupuesto': 'Económico',
            'descripcion': 'Visita las famosas islas artificiales de totora. Conoce la cultura uro y disfruta de las vistas del Lago Titicaca.',
            'imagen': 'https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=500&q=60',
            'personas_min': 2,
            'personas_max': 6,
            'rating': 4.8,
            'reviews': 120,
            'precio': 40
        },
        {
            'id': 2,
            'titulo': 'Uros + Taquile - Full Day',
            'destino': 'Uros + Taquile',
            'duracion': '1',
            'presupuesto': 'Estándar',
            'descripcion': 'Tour completo con visita a dos destinos. Incluye almuerzo típico y navegación en lancha privada.',
            'imagen': 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=500&q=60',
            'personas_min': 4,
            'personas_max': 10,
            'rating': 4.9,
            'reviews': 85,
            'precio': 110
        },
        {
            'id': 3,
            'titulo': 'Chullpas de Sillustani',
            'destino': 'Sillustani',
            'duracion': '1',
            'presupuesto': 'Económico',
            'descripcion': 'Descubre las torres funerarias preincaicas. Vistas panorámicas espectaculares de la laguna Umayo.',
            'imagen': 'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=500&q=60',
            'personas_min': 2,
            'personas_max': 8,
            'rating': 4.7,
            'reviews': 65,
            'precio': 60
        },
        {
            'id': 4,
            'titulo': 'Paquete de Lujo - 3 Destinos',
            'destino': 'Lago Titicaca',
            'duracion': '2',
            'presupuesto': 'Premium',
            'descripcion': 'Tour de 2 días completo. Incluye alojamiento, todas las comidas y transporte en lancha premium.',
            'imagen': 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=500&q=60',
            'personas_min': 4,
            'personas_max': 12,
            'rating': 5.0,
            'reviews': 142,
            'precio': 280
        },
        {
            'id': 5,
            'titulo': 'Experiencia Completa del Altiplano',
            'destino': 'Lago Titicaca',
            'duracion': '3',
            'presupuesto': 'Premium',
            'descripcion': '3 días de aventura. Visita todos los destinos principales con guías especializados y comidas gourmet.',
            'imagen': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=500&q=60',
            'personas_min': 6,
            'personas_max': 15,
            'rating': 5.0,
            'reviews': 98,
            'precio': 420
        },
        {
            'id': 6,
            'titulo': 'Tour VIP - Grupo Privado',
            'destino': 'Lago Titicaca',
            'duracion': '4',
            'presupuesto': 'Lujo',
            'descripcion': 'Experiencia personalizada. Guía privado, itinerario personalizado y las mejores comodidades disponibles.',
            'imagen': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=60',
            'personas_min': 2,
            'personas_max': 8,
            'rating': 5.0,
            'reviews': 156,
            'precio': 650
        }
    ]

    context = {
        'packages': packages
    }

    return render(request, 'package.html', context)
