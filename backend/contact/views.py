import json
from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt   # public JSON API called from the React site (no cookies/session used)
from django.views.decorators.http import require_POST
from .models import Message

@csrf_exempt
@require_POST
def contact(request):
    try: d = json.loads(request.body or '{}')
    except ValueError: return JsonResponse({'error': 'Invalid request.'}, status=400)
    name, email, subject, body = (str(d.get(k, '')).strip() for k in ('name', 'email', 'subject', 'message'))
    if not all([name, email, subject, body]): return JsonResponse({'error': 'Please fill in all fields.'}, status=400)
    try: validate_email(email)
    except ValidationError: return JsonResponse({'error': 'Please enter a valid email address.'}, status=400)
    if len(name) > 120 or len(subject) > 200 or len(body) > 5000: return JsonResponse({'error': 'Message is too long.'}, status=400)
    Message.objects.create(name=name, email=email, subject=subject, message=body)
    if settings.CONTACT_EMAIL_TO:
        try: send_mail(f'Portfolio: {subject}', f'From {name} <{email}>\n\n{body}', None, [settings.CONTACT_EMAIL_TO])
        except Exception: pass  # message is already saved; don't fail the visitor
    return JsonResponse({'ok': True}, status=201)
