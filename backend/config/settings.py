from pathlib import Path
import os
from django.utils.translation import gettext_lazy as _
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.getenv('SECRET_KEY', 'django-insecure-dev-key-change-in-production')

DEBUG = os.getenv('DEBUG', 'True').lower() in ('true', '1', 'yes')

ALLOWED_HOSTS = os.getenv('ALLOWED_HOSTS', 'localhost,127.0.0.1').split(',')

INSTALLED_APPS = [
    'jazzmin',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'rest_framework.authtoken',
    'corsheaders',
    'django_cleanup',
    'ckeditor',
    'adminsortable2',
    'modeltranslation',
    'drf_spectacular',
    'content',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.locale.LocaleMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

MODELTRANSLATION_DEFAULT_LANGUAGE = 'en'
MODELTRANSLATION_LANGUAGES = ('en', 'ru', 'de')
MODELTRANSLATION_FALLBACK_LANGUAGES = ('en',)

LANGUAGE_CODE = 'ru'
LANGUAGES = [
    ('ru', _('Russian')),
    ('en', _('English')),
    ('de', _('German')),
]
LOCALE_PATHS = [
    BASE_DIR / 'locale',
    BASE_DIR / 'content' / 'locale',
]
TIME_ZONE = 'Europe/Moscow'
USE_I18N = True
USE_L10N = True
USE_TZ = True

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_DIRS = [
    BASE_DIR / 'static',
]
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
]
CORS_ALLOW_CREDENTIALS = True

REST_FRAMEWORK = {
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 12,
    'DEFAULT_PERMISSION_CLASSES': [
        'content.api.permissions.IsAdminOrReadOnly',
    ],
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
        'rest_framework.authentication.BasicAuthentication',
    ],
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
        'rest_framework.throttling.UserRateThrottle',
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '100/day',
        'user': '1000/day',
    },
    'DEFAULT_SCHEMA_CLASS': 'drf_spectacular.openapi.AutoSchema',
}

CKEDITOR_UPLOAD_PATH = 'uploads/'
CKEDITOR_CONFIGS = {
    'default': {
        'toolbar': 'full',
        'height': 400,
        'width': '100%',
        'extraPlugins': ','.join(['codesnippet', 'image2', 'uploadimage']),
    },
}

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
        'LOCATION': 'spires-cache',
        'TIMEOUT': 300,
    }
}

EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
DEFAULT_FROM_EMAIL = 'noreply@spires.ru'
CONTACT_EMAIL = 'info@spires.ru'

JAZZMIN_SETTINGS = {
    'site_title': _('Spires Admin'),
    'site_header': 'Spires',
    'site_brand': 'Spires',
    'site_logo': None,
    'login_logo': None,
    'login_logo_dark': None,
    'site_icon': None,
    'welcome_sign': _('Welcome to Spires admin panel'),
    'copyright': '© 2026 Spires',
    'search_model': [],
    'user_avatar': None,
    'topmenu_links': [
        {'name': _('Home'), 'url': 'admin:index', 'permissions': ['auth.view_user']},
        {'name': _('Site'), 'url': '/', 'new_window': False},
        {'name': _('API'), 'url': '/api/v1/', 'new_window': True},
        {'name': _('Media'), 'url': '/media/', 'new_window': True},
    ],
    'usermenu_links': [
        {'name': _('Site'), 'url': '/', 'new_window': False},
    ],
    'show_sidebar': True,
    'navigation_expanded': True,
    'hide_apps': [],
    'hide_models': [],
    'order_with_respect_to': [],
    'custom_css': 'admin/css/spires.css',
    'custom_js': None,
    'icons': {
        'auth': 'fas fa-users-cog',
        'auth.user': 'fas fa-user',
        'auth.group': 'fas fa-users',
        'content.SiteSettings': 'fas fa-cog',
        'content.SiteContent': 'fas fa-file-alt',
        'content.Advantage': 'fas fa-star',
        'content.CompanyStat': 'fas fa-chart-bar',
        'content.Technology': 'fas fa-microchip',
        'content.TechnologyStep': 'fas fa-list-ol',
        'content.OperatingCondition': 'fas fa-thermometer-half',
        'content.Compatibility': 'fas fa-random',
        'content.ComparisonRow': 'fas fa-balance-scale',
        'content.Solution': 'fas fa-lightbulb',
        'content.SolutionAdvantage': 'fas fa-check-circle',
        'content.MaterialCategory': 'fas fa-folder',
        'content.Material': 'fas fa-cube',
        'content.Training': 'fas fa-graduation-cap',
        'content.TrainingFormat': 'fas fa-chalkboard-teacher',
        'content.TrainingBenefit': 'fas fa-plus-circle',
        'content.TrainingSupport': 'fas fa-headset',
        'content.Case': 'fas fa-briefcase',
        'content.Article': 'fas fa-newspaper',
        'content.ContactMessage': 'fas fa-envelope',
        'content.Review': 'fas fa-comment',
        'content.FAQ': 'fas fa-question-circle',
        'content.Distributor': 'fas fa-building',
        'content.Certificate': 'fas fa-certificate',
        'content.DifferenceFeature': 'fas fa-dot-circle',
        'content.TechnologyDifference': 'fas fa-cogs',
        'content.TechDifferenceBenefit': 'fas fa-circle',
        'content.TrainingKeyOutcome': 'fas fa-check',
        'content.ContactPhone': 'fas fa-phone',
        'content.ContactEmail': 'fas fa-at',
        'content.CaseImage': 'fas fa-image',
        'content.CaseResultComparison': 'fas fa-columns',
        'content.PrivacyPolicy': 'fas fa-shield-alt',
    },
    'default_icon_parents': 'fas fa-chevron-circle-right',
    'default_icon_children': 'fas fa-circle',
    'related_modal_active': True,
    'show_ui_builder': False,
    'changeform_format': 'horizontal_tabs',
    'changeform_format_overrides': {},
    'language_chooser': True,
}

JAZZMIN_UI_TWEAKS = {
    'navbar_small_text': False,
    'footer_small_text': False,
    'body_small_text': False,
    'brand_small_text': False,
    'brand_colour': 'navbar-dark',
    'accent': 'accent-primary',
    'navbar': 'navbar-dark',
    'no_navbar_border': True,
    'navbar_fixed': True,
    'layout_boxed': False,
    'footer_fixed': False,
    'sidebar_fixed': True,
    'sidebar': 'sidebar-dark-primary',
    'sidebar_nav_small_text': False,
    'sidebar_disable_expand': False,
    'sidebar_nav_child_indent': True,
    'sidebar_nav_compact_style': False,
    'sidebar_nav_legacy_style': False,
    'sidebar_nav_flat_style': False,
    'theme': 'default',
    'dark_mode_theme': None,
    'button_classes': {
        'primary': 'btn-warning',
        'secondary': 'btn-outline-secondary',
        'info': 'btn-info',
        'warning': 'btn-warning',
        'danger': 'btn-danger',
        'success': 'btn-success',
    },
}
