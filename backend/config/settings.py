import os
from pathlib import Path
BASE_DIR = Path(__file__).resolve().parent.parent
env = lambda k, d='': os.environ.get(k, d)

SECRET_KEY = env('DJANGO_SECRET_KEY', 'dev-only-insecure-key')   # set a real one in production
DEBUG = env('DJANGO_DEBUG', 'True') == 'True'
ALLOWED_HOSTS = [h for h in env('DJANGO_ALLOWED_HOSTS', '127.0.0.1,localhost').split(',') if h]

INSTALLED_APPS = ['django.contrib.admin', 'django.contrib.auth', 'django.contrib.contenttypes',
                  'django.contrib.sessions', 'django.contrib.messages', 'django.contrib.staticfiles',
                  'corsheaders', 'contact']
MIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', 'django.middleware.security.SecurityMiddleware',
              'django.contrib.sessions.middleware.SessionMiddleware', 'django.middleware.common.CommonMiddleware',
              'django.middleware.csrf.CsrfViewMiddleware', 'django.contrib.auth.middleware.AuthenticationMiddleware',
              'django.contrib.messages.middleware.MessageMiddleware']
ROOT_URLCONF = 'config.urls'
TEMPLATES = [{'BACKEND': 'django.template.backends.django.DjangoTemplates', 'DIRS': [], 'APP_DIRS': True,
              'OPTIONS': {'context_processors': ['django.template.context_processors.request',
                          'django.contrib.auth.context_processors.auth', 'django.contrib.messages.context_processors.messages']}}]
WSGI_APPLICATION = 'config.wsgi.application'
DATABASES = {'default': {'ENGINE': 'django.db.backends.sqlite3', 'NAME': BASE_DIR / 'db.sqlite3'}}
STATIC_URL = 'static/'; STATIC_ROOT = BASE_DIR / 'staticfiles'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
USE_TZ = True

CORS_ALLOWED_ORIGINS = [o for o in env('CORS_ALLOWED_ORIGINS', 'http://localhost:5173').split(',') if o]

# Email is optional. Without EMAIL_HOST, messages are only saved to SQLite (view them in /admin).
CONTACT_EMAIL_TO = env('CONTACT_EMAIL_TO')
if env('EMAIL_HOST'):
    EMAIL_HOST, EMAIL_PORT = env('EMAIL_HOST'), int(env('EMAIL_PORT', '587'))
    EMAIL_HOST_USER, EMAIL_HOST_PASSWORD, EMAIL_USE_TLS = env('EMAIL_HOST_USER'), env('EMAIL_HOST_PASSWORD'), True
else:
    EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
