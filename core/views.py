from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail, EmailMessage
from django.conf import settings
import json

def index(request):
    """Vista de la página principal"""
    return render(request, 'index.html')

def about(request):
    """Vista de la página sobre nosotros"""
    return render(request, 'about.html')

def testimonials(request):
    """Vista de la página de testimonios"""
    return render(request, 'testimonial.html')

@require_POST
@csrf_exempt  # Por ahora, para desarrollo
def send_quotation(request):
    """Vista para enviar cotización por email"""
    try:
        # Obtener datos del POST
        data = json.loads(request.body)

        tour_title = data.get('tourTitle', 'Tour')
        name = data.get('name', '')
        email = data.get('email', '')
        phone = data.get('phone', '')
        persons = data.get('persons', '1')
        date = data.get('date', '')
        time = data.get('time', '')
        comments = data.get('comments', '')
        price_per_person = data.get('pricePerPerson', '0')
        total = data.get('total', '0')

        # Crear el contenido del email
        subject = f'Nueva Solicitud de Cotización - {tour_title}'

        message = f"""
Nueva solicitud de cotización recibida:

DATOS DEL CLIENTE:
==================
Nombre: {name}
Email: {email}
WhatsApp: {phone}

DETALLES DEL TOUR:
==================
Tour: {tour_title}
Fecha solicitada: {date}
Horario: {time}
Número de personas: {persons}

COSTOS:
==================
Precio por persona: S/ {price_per_person}
Total estimado: S/ {total}

COMENTARIOS:
==================
{comments if comments else 'Sin comentarios adicionales'}

---
Este email fue generado automáticamente desde el formulario de cotización web.
        """

        # Email HTML más profesional
        html_message = f"""
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .section {{ background: white; padding: 20px; margin: 15px 0; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }}
                .section-title {{ color: #667eea; font-size: 18px; font-weight: bold; margin-bottom: 15px; border-bottom: 2px solid #667eea; padding-bottom: 10px; }}
                .info-row {{ display: flex; padding: 8px 0; border-bottom: 1px solid #eee; }}
                .info-label {{ font-weight: bold; width: 40%; color: #555; }}
                .info-value {{ width: 60%; }}
                .highlight {{ background: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 15px 0; }}
                .footer {{ text-align: center; color: #999; font-size: 12px; margin-top: 20px; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1 style="margin: 0;">🎫 Nueva Cotización</h1>
                    <p style="margin: 10px 0 0 0;">Kharim Expedition</p>
                </div>
                <div class="content">
                    <div class="section">
                        <div class="section-title">👤 DATOS DEL CLIENTE</div>
                        <div class="info-row">
                            <div class="info-label">Nombre:</div>
                            <div class="info-value">{name}</div>
                        </div>
                        <div class="info-row">
                            <div class="info-label">Email:</div>
                            <div class="info-value"><a href="mailto:{email}">{email}</a></div>
                        </div>
                        <div class="info-row">
                            <div class="info-label">WhatsApp:</div>
                            <div class="info-value"><a href="https://wa.me/{phone.replace('+', '').replace(' ', '')}">{phone}</a></div>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-title">🗺️ DETALLES DEL TOUR</div>
                        <div class="info-row">
                            <div class="info-label">Tour:</div>
                            <div class="info-value"><strong>{tour_title}</strong></div>
                        </div>
                        <div class="info-row">
                            <div class="info-label">Fecha:</div>
                            <div class="info-value">{date}</div>
                        </div>
                        <div class="info-row">
                            <div class="info-label">Horario:</div>
                            <div class="info-value">{time}</div>
                        </div>
                        <div class="info-row">
                            <div class="info-label">Personas:</div>
                            <div class="info-value">{persons}</div>
                        </div>
                    </div>

                    <div class="section">
                        <div class="section-title">💰 COSTOS</div>
                        <div class="info-row">
                            <div class="info-label">Precio por persona:</div>
                            <div class="info-value">S/ {price_per_person}</div>
                        </div>
                        <div class="info-row" style="border-bottom: none;">
                            <div class="info-label">Total estimado:</div>
                            <div class="info-value"><strong style="color: #28a745; font-size: 18px;">S/ {total}</strong></div>
                        </div>
                    </div>

                    {f'''
                    <div class="section">
                        <div class="section-title">📝 COMENTARIOS</div>
                        <p style="margin: 0; white-space: pre-wrap;">{comments}</p>
                    </div>
                    ''' if comments else ''}

                    <div class="highlight">
                        <strong>⏰ Acción requerida:</strong> Contactar al cliente dentro de las próximas 24 horas.
                    </div>

                    <div class="footer">
                        <p>Este email fue generado automáticamente desde kharimexpedition.com</p>
                        <p>© {date[:4] if date else '2026'} Kharim Expedition - Puno, Perú</p>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """

        # Enviar email
        email_message = EmailMessage(
            subject=subject,
            body=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[settings.CONTACT_EMAIL],
            reply_to=[email],  # Permite responder directamente al cliente
        )
        email_message.content_subtype = 'html'
        email_message.body = html_message

        email_message.send(fail_silently=False)

        return JsonResponse({
            'success': True,
            'message': 'Cotización enviada exitosamente'
        })

    except Exception as e:
        return JsonResponse({
            'success': False,
            'message': f'Error al enviar cotización: {str(e)}'
        }, status=500)
