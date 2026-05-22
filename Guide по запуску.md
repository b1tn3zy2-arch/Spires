# Spires

Инновационная технология санации канализационных систем.

## Структура проекта

```
spires/
├── backend/          # Django REST Framework API
│   ├── config/       # Django settings, urls, wsgi
│   ├── content/      # Модели, админка, API views
│   │   ├── api/      # ViewSet'ы, сериализаторы, роуты
│   │   ├── locale/   # Переводы админки (ru, en, de)
│   │   └── management/commands/  # seed_data
│   ├── static/       # Кастомные стили для админки
│   ├── templates/    # Шаблоны (homepage)
│   ├── media/        # Загруженные файлы
│   └── locale/       # Глобальные переводы
├── frontend/         # Vite + React + TypeScript
│   └── src/
│       ├── api/          # Axios клиент и эндпоинты
│       ├── components/   # Header, Footer, Layout...
│       ├── locales/      # en.json, de.json, ru.json
│       ├── pages/        # Страницы сайта
│       ├── types/        # TypeScript интерфейсы
│       └── store/        # Zustand store
└── Spires.pdf        # Дизайн-макет
```

## Быстрый запуск

### Требования

- Python 3.12+
- Node.js 20+
- npm

### Бэкенд

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data
python manage.py createsuperuser
python manage.py seed_data          # базовые тестовые данные
python manage.py load_test_data    # твои сохранённые данные из админки
python manage.py runserver
```

Бэкенд доступен на http://127.0.0.1:8000/

- Админка: http://127.0.0.1:8000/admin/
- API: http://127.0.0.1:8000/api/v1/
- Медиа: http://127.0.0.1:8000/media/

### Фронтенд

```bash
cd frontend
npm install
npm run dev
```

Фронтенд доступен на http://localhost:5173/

## API эндпоинты

| Эндпоинт | Описание |
|---|---|
| `GET /api/v1/site-settings/` | Глобальные настройки сайта |
| `GET /api/v1/site-content/<key>/` | Контент по ключу |
| `GET /api/v1/advantages/` | Преимущества (главная) |
| `GET /api/v1/company-stats/` | Статистика компании |
| `GET /api/v1/technologies/` | Технологии |
| `GET /api/v1/operating-conditions/` | Условия эксплуатации |
| `GET /api/v1/compatibilities/` | Совместимость (диаметры) |
| `GET /api/v1/certificates/` | Сертификаты |
| `GET /api/v1/comparison-rows/` | Таблица сравнения |
| `GET /api/v1/solutions/` | Решения |
| `GET /api/v1/material-categories/` | Категории материалов |
| `GET /api/v1/materials/?category=slug` | Материалы (с фильтром) |
| `GET /api/v1/training/` | Обучение |
| `GET /api/v1/cases/?year=2025&show_on_home=true` | Кейсы |
| `GET /api/v1/articles/` | Статьи |
| `GET /api/v1/reviews/?show_on_home=true` | Отзывы |
| `GET /api/v1/faq/` | FAQ |
| `GET /api/v1/distributors/` | Дистрибьюторы |
| `POST /api/v1/contact/` | Отправка формы связи |

## Админ-панель

Все тексты, изображения, видео на сайте редактируются через админку.

**Логин:** admin
**Пароль:** admin123 (создаётся через `createsuperuser`)

Поддерживаемые языки интерфейса:
- Русский (по умолчанию)
- English
- Deutsch

## Локализация

### Админка (Django)

Переводы моделей и полей в `content/locale/`:
- `ru/` — 139 записей
- `de/` — 139 записей
- `en/` — 118 записей (pass-through)

После изменения .po файлов скомпилировать .mo:
```bash
pip install polib
python -c "import polib; po=polib.pofile('content/locale/ru/LC_MESSAGES/django.po'); po.save_as_mofile('content/locale/ru/LC_MESSAGES/django.mo')"
```

### Фронтенд (React)

Файлы переводов в `frontend/src/locales/`:
- `en.json` — English (120 ключей)
- `de.json` — Deutsch (120 ключей)
- `ru.json` — Русский (120 ключей)

Переключение языков через `<LanguageSwitcher />` в шапке сайта.

## Модели данных

- **SiteSettings** — глобальные настройки (singleton)
- **Advantage** — преимущества (главная)
- **CompanyStat** — статистика компании
- **Technology** — технологии (+ TechnologyStep)
- **OperatingCondition** — условия эксплуатации
- **Compatibility** — совместимость (DN100, DN125, DN150)
- **Certificate** — сертификаты
- **ComparisonRow** — таблица сравнения
- **Solution** — решения (+ SolutionAdvantage)
- **MaterialCategory / Material** — материалы с категориями
- **Training** — обучение (+ TrainingFormat, TrainingBenefit, TrainingSupport)
- **Case** — кейсы (с флагом show_on_home)
- **Article** — статьи (RichTextField через CKEditor)
- **Review** — отзывы (с флагом show_on_home)
- **FAQ** — вопросы и ответы
- **Distributor** — дистрибьюторы
- **SiteContent** — произвольный контент (по ключу)
- **ContactMessage** — сообщения из формы обратной связи

## Кэширование

- Backend: LocMemCache с TTL 300 сек
- Frontend: React Query с staleTime: 0 для siteSettings

При изменении любой модели в админке кэш автоматически сбрасывается (post_save/post_delete сигналы).
