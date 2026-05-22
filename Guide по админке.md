# Spires — полная инструкция по админ-панели

> Логин: `admin` / `admin123`  
> Админка: http://127.0.0.1:8000/admin/

---

## Содержание

1. [Глобальные настройки (Site Settings)](#1-глобальные-настройки)
2. [Главная страница](#2-главная-страница)
3. [Технология](#3-технология)
4. [Решения](#4-решения)
5. [Материалы](#5-материалы)
6. [Обучение](#6-обучение)
7. [Отличия](#7-отличия)
8. [Кейсы](#8-кейсы)
9. [Статьи](#9-статьи)
10. [Контакты](#10-контакты)
11. [FAQ, Отзывы, Сертификаты](#11-faq-отзывы-сертификаты)
12. [Контент страниц (Site Content)](#12-контент-страниц)
13. [Политика конфиденциальности](#13-политика-конфиденциальности)
14. [Under Construction](#14-under-construction)
15. [Загрузка/сброс данных](#15-загрузкасброс-данных)

---

## 1. Глобальные настройки

**Путь:** `Content → Site settings → Изменить`

> Здесь одна единственная запись. Всё, что в ней меняешь — сразу на всём сайте.

| Поле | Где видно на сайте |
|------|-------------------|
| **Site name** | `<title>` вкладки браузера |
| **Logo** | Шапка сайта, футер |
| **Favicon** | Иконка вкладки браузера |
| **Phone** | Шапка (пилюля телефона), футер |
| **Email** | Шапка (пилюля email), футер |
| **Address** | Страница Контакты |
| **Google/Telegram/WhatsApp URL** | Иконки соцсетей в шапке и футере |
| **Copyright text** | Нижняя строка футера |
| **Hero title** | Главная страница — большой заголовок H1 |
| **Hero subtitle** | Главная — подзаголовок под H1 |
| **Hero button text** | Главная — текст на оранжевой кнопке |
| **Hero button link** | Куда ведёт кнопка |
| **Hero image** | Фоновое изображение Hero-блока |
| **Tech block title** | Главная — заголовок блока Технологии |
| **Tech block description** | Главная — текст блока Технологии |
| **Tech block video URL** | Главная — видео в блоке Технологии (пока не используется) |
| **Tech block image** | Главная — фото справа в блоке Технологии |
| **About title / text / image** | Главная — блок «О компании» |
| **Solutions page title** | Страница Решения — заголовок H1 |
| **Solutions promo text** | Страница Решения — текст под заголовком |
| **Contacts address / phone / email / hours** | Страница Контакты |
| **Map embed URL** | Страница Контакты — карта (iframe Google Maps) |
| **Meta title / description** | SEO-теги |
| **Differences hero title / text** | Страница Отличия — заголовок и текст |
| **Under construction heading / text** | Страница-заглушка |
| **U/C contact name / role / phone 1-2 / email 1-2** | Контакты на странице-заглушке |
| **Feedback modal title / text / image** | Модальное окно «Any other questions?» |
| **404 title / text / buttons** | Страница 404 |
| **Developed by text** | Футер — текст «Developed by» |
| **Footer processing / agreement / privacy text** | Ссылки в футере |

---

## 2. Главная страница

### 2.1 Преимущества (Advantages)

**Путь:** `Content → Advantages`

Каждая запись — одна карточка. Меняй и сразу видно на главной.

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок карточки |
| **Description** | Текст под заголовком |
| **Order** | Порядок (1-6) |
| **Is published** | Показывать/скрыть |

### 2.2 Статистика компании (Company stats)

**Путь:** `Content → Company stats`

4 карточки в блоке «О компании».

| Поле | Эффект |
|------|--------|
| **Value** | Крупная цифра (например, `> 3,000 meters`) |
| **Label** | Подпись под цифрой |
| **Order** | Порядок |

---

## 3. Технология

### 3.1 Технология (Technology)

**Путь:** `Content → Technologys`

| Поле | Где видно |
|------|-----------|
| **Title** | H1 на странице Технологии |
| **Short description** | Подзаголовок |
| **Description** | Описание |
| **Benefits** | Список «without excavation...» (по строке на пункт) |
| **Image / Image 2 / Image 3** | Три фото в ряд под заголовком |
| **Video URL** | Видео (пока не используется) |
| **Stages image** | Большое фото справа в секции «Этапы» |
| **Order** | Порядок (если несколько технологий) |

### 3.2 Этапы работы (Technology steps)

**Путь:** `Content → Technology steps`  
Или внутри Technology → вкладка **Technology steps** внизу

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок этапа |
| **Description** | Описание |
| **Order** | Номер этапа |

### 3.3 Условия эксплуатации (Operating conditions)

**Путь:** `Content → Operating conditions`

4 карточки в градиентном блоке «Conditions».

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок карточки |
| **Description** | Текст |
| **Icon** | Emoji (не обязательно) |
| **Order** | Порядок |

### 3.4 Совместимость (Compatibilities)

**Путь:** `Content → Compatibilities`

Карточки DN100, DN125, DN150.

| Поле | Эффект |
|------|--------|
| **Diameter** | DN100, DN125, DN150 |
| **Description** | Текст под диаметром |
| **Image** | Фото в карточке |
| **Order** | Порядок |

### 3.5 Сертификаты (Certificates)

**Путь:** `Content → Certificates`

| Поле | Эффект |
|------|--------|
| **Image** | Изображение сертификата |
| **Title** | Подпись (не обязательно) |
| **Order** | Порядок |

### 3.6 Таблица сравнения (Comparison rows)

**Путь:** `Content → Comparison rows`

| Поле | Эффект |
|------|--------|
| **Criterion** | Название критерия (левая колонка) |
| **Traditional method** | Средняя колонка |
| **Spires method** | Правая колонка (зелёная галочка) |
| **Order** | Порядок строк |

---

## 4. Решения

### 4.1 Список решений (Solutions)

**Путь:** `Content → Solutions`

Каждая запись = карточка на странице `/solutions`.

| Поле | Где видно |
|------|-----------|
| **Title** | Заголовок карточки + H1 на детальной |
| **Description** | Текст в карточке |
| **Full description** | Два абзаца на детальной странице |
| **Benefits** | Список (по строке) |
| **Image** | Фото карточки (не обязательно) |
| **Slug** | URL: `/solutions/<slug>` |
| **Is published** | Показывать/скрыть |

### 4.2 Economy / Advantages / Suitable (Solution advantages)

**Путь:** `Content → Solution advantages`

Это карточки для трёх секций детальной страницы решения. **Порядковые номера определяют секцию:**

| Order | Секция |
|-------|--------|
| 1-4 | Economy (экономические показатели) |
| 5-9 | Advantages (преимущества) |
| 10-13 | Suitable for whom (кому подходит) |

| Поле | Эффект |
|------|--------|
| **Solution** | К какому решению относится |
| **Title** | Заголовок карточки |
| **Description** | Текст карточки |
| **Order** | Порядок (1-13) |

### 4.3 Детальная страница решения — доп. поля

**Путь:** `Content → Solutions → выбрать → изменить`

| Поле | Где видно |
|------|-----------|
| **Economy image** | Фото слева в секции Economy |
| **Economy title** | Заголовок H2 в Economy |
| **Economy description** | Текст под заголовком |
| **Advantages title** | Заголовок H2 в Advantages |
| **Advantages image** | Фото в строке Advantages |
| **Suitable title** | Заголовок H2 в Suitable |
| **Gallery image** | Фото слева в Suitable |

---

## 5. Материалы

### 5.1 Категории (Material categories)

**Путь:** `Content → Material categories`

| Поле | Где видно |
|------|-----------|
| **Name** | Название категории на странице `/materials` |
| **Description** | Текст в карточке категории |
| **Image** | Фото в карточке категории |
| **Slug** | URL: `/materials/category/<slug>` |
| **Order** | Порядок |

### 5.2 Материалы (Materials)

**Путь:** `Content → Materials`

| Поле | Где видно |
|------|-----------|
| **Name** | Название + H1 на детальной |
| **Description** | Текст (абзацы разделять пустой строкой) |
| **Category** | К какой категории |
| **Image** | Фото на детальной странице |
| **Specifications** | JSON: `{"Ключ":"Значение"}` — таблица характеристик |
| **Applications** | Текст (по строке на пункт) — список «Application» |
| **Slug** | URL |
| **Is published** | Показывать/скрыть |

---

## 6. Обучение

### 6.1 Основная страница (Training)

**Путь:** `Content → Training`

| Поле | Где видно |
|------|-----------|
| **Title** | H1 на странице |
| **Description** | Первый абзац текста |
| **Full content** | Второй абзац текста |
| **Image** | Фото справа в Hero |
| **Hero image** | Доп. фото Hero |
| **Hero button text** | Текст на кнопке |
| **Duration** | Длительность (пока не показывается) |

### 6.2 Ключевые результаты (Training key outcomes)

**Путь:** `Content → Training key outcomes`

4 пункта в маркированном списке Hero.

| Поле | Эффект |
|------|--------|
| **Text** | Текст пункта |
| **Order** | Порядок (1-4) |

### 6.3 Форматы обучения (Training formats)

**Путь:** `Content → Training formats`

3 карточки в градиентном блоке «How is the training going».

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок карточки |
| **Description** | Полное описание |
| **Audience** | Текст «For whom: ...» |
| **Order** | Порядок (1-3) |

### 6.4 Причины (Training benefits)

**Путь:** `Content → Training benefits`

5 карточек «Why learning is an investment».

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок |
| **Description** | Текст |
| **Order** | Порядок |

### 6.5 Поддержка (Training supports)

**Путь:** `Content → Training supports`

4 карточки в секции Support.

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок |
| **Description** | Текст |
| **Order** | Порядок (1-4) |

---

## 7. Отличия

### 7.1 Карточки отличий (Difference features)

**Путь:** `Content → Difference features`

5 карточек в правой колонке Hero.

| Поле | Эффект |
|------|--------|
| **Title** | Заголовок |
| **Description** | Текст |
| **Is wide** | Растянуть на всю ширину (для All-season) |
| **Order** | Порядок (1-5) |
| **Is published** | Показывать/скрыть |

### 7.2 Технологии отличий (Technology differences)

**Путь:** `Content → Technology differences`

4 блока с технологиями в сетке 2×2.

| Поле | Эффект |
|------|--------|
| **Label** | Метка (например, `[ Technology 1 ]`) |
| **Title** | Заголовок H3 |
| **Description** | Текст |
| **Image** | Фото справа в карточке |
| **Order** | Порядок (1-4) |

Внутри каждой технологии — вкладка **Tech difference benefits** (4 пункта с оранжевыми кружками). Меняй текст и порядок.

---

## 8. Кейсы

### 8.1 Список кейсов (Cases)

**Путь:** `Content → Cases`

| Поле | Где видно |
|------|-----------|
| **Title** | Заголовок на `/cases` + H1 детальной |
| **Client** | Имя клиента |
| **Description** | Текст в карточке |
| **Full description** | Текст на детальной |
| **Challenge** | Блок «Задача» |
| **Solution** | Блок «Решение» |
| **Results** | Блок «Результаты» |
| **Image** | Фото в карточке + детальной |
| **Year** | Год `[ 2025 ]` в карточке |
| **Slug** | URL |
| **Is published** | Показывать/скрыть |
| **Show on home** | Показывать на главной |
| **Key parameters** | JSON таблица параметров |
| **Problems** | JSON массив проблем |
| **Objectives** | JSON массив целей |
| **Stages** | JSON массив этапов |
| **Related cases** | Похожие проекты (выбрать из списка) |

### 8.2 Фото кейса (Case images)

**Путь:** внутри Case → вкладка **Case images**

| Поле | Эффект |
|------|--------|
| **Image** | Фото в галерее |
| **Title** | Подпись |
| **Order** | Порядок |

### 8.3 Сравнение результатов (Case result comparisons)

**Путь:** внутри Case → вкладка **Case result comparisons**

| Поле | Эффект |
|------|--------|
| **Criterion** | Критерий |
| **Traditional value** | Традиционный метод |
| **Spires value** | Метод SP!RES |
| **Order** | Порядок строк |

---

## 9. Статьи

### 9.1 Статьи (Articles)

**Путь:** `Content → Articles`

| Поле | Где видно |
|------|-----------|
| **Title** | Заголовок H3 в карточке + H1 на детальной |
| **Content** | HTML-текст статьи (CKEditor) |
| **Excerpt** | Краткое описание в карточке |
| **Image** | Фото в карточке + детальной |
| **Author** | Имя автора |
| **Slug** | URL |
| **Published at** | Дата (авто) |
| **Is published** | Показывать/скрыть |

> **Content** поддерживает HTML: заголовки H2-H4, списки, таблицы. Используй CKEditor для форматирования.

---

## 10. Контакты

### 10.1 Телефоны (Contact phones)

**Путь:** `Content → Contact phones`

| Поле | Эффект |
|------|--------|
| **Label** | Имя/должность |
| **Phone** | Номер телефона |
| **Order** | Порядок в списке |

### 10.2 Email (Contact emails)

**Путь:** `Content → Contact emails`

| Поле | Эффект |
|------|--------|
| **Label** | Назначение (General questions etc.) |
| **Email** | Адрес |
| **Order** | Порядок |

### 10.3 Дистрибьюторы (Distributors)

**Путь:** `Content → Distributors`

| Поле | Эффект |
|------|--------|
| **Name** | Название |
| **Logo** | Логотип (246×100) |
| **City / Phone / Email** | Доп. инфо |
| **Order** | Порядок |

---

## 11. FAQ, Отзывы, Сертификаты

### FAQ

**Путь:** `Content → Faqs`

| Поле | Эффект |
|------|--------|
| **Question** | Вопрос |
| **Answer** | Ответ |
| **Order** | Порядок |
| **Is active** | Показывать/скрыть |

### Отзывы (Reviews)

**Путь:** `Content → Reviews`

| Поле | Эффект |
|------|--------|
| **Author name / company / position** | Кто оставил |
| **Text** | Текст отзыва |
| **Rating** | Оценка (1-5) |
| **Date** | Дата |
| **Image** | Фото/логотип компании |
| **Is published** | Показывать |
| **Show on home** | Показывать на главной |

### Сертификаты (Certificates)

**Путь:** `Content → Certificates`

| Поле | Эффект |
|------|--------|
| **Image** | Изображение |
| **Title** | Подпись |
| **Order** | Порядок |

---

## 12. Контент страниц

**Путь:** `Content → Site contents`

Это текст произвольных страниц. Каждая запись имеет ключ (`key`), по которому фронт её запрашивает.

| Key | Где видно |
|-----|-----------|
| `privacy_policy` | Старая политика (заменена на PrivacyPolicy) |
| `user_agreement` | Пользовательское соглашение (футер) |
| `personal_data_processing` | Обработка данных (футер) |
| `differences_page` | Текст на странице Отличия |
| `under_construction` | Текст заглушки |
| `training_page` | Текст обучения |

---

## 13. Политика конфиденциальности

**Путь:** `Content → Privacy policy → Изменить`

| Поле | Где видно |
|------|-----------|
| **Title** | H1 на странице `/privacy` |
| **Content** | HTML-текст (CKEditor) |
| **Updated at** | Дата обновления (авто) |

---

## 14. Under Construction

Страница `/development` берёт данные из **Site Settings** (см. раздел 1).

Контакты на этой странице — отдельные от основных! Меняются в полях:
- `U/C contact name`
- `U/C contact role`
- `U/C contact phone 1`, `U/C contact phone 2`
- `U/C contact email 1`, `U/C contact email 2`
- `Under construction heading`, `Under construction text`

---

## 15. Загрузка/сброс данных

### Заполнить БД тестовыми данными

```bash
cd backend
python manage.py seed_data
```

### Загрузить сохранённую фикстуру

```bash
python manage.py load_test_data
```

### Полный сброс и восстановление

```bash
Remove-Item backend\db.sqlite3 -Force
cd backend
python manage.py migrate
python manage.py seed_data
python manage.py shell -c "from django.contrib.auth.models import User; User.objects.create_superuser('admin','admin@spires.com','admin123')"
```

---

## Шпаргалка: что где менять по страницам

| Страница сайта | Где менять в админке |
|---------------|---------------------|
| **Шапка (лого, телефон, email)** | Site Settings |
| **Футер (копирайт, ссылки)** | Site Settings |
| **Главная — Hero** | Site Settings (hero_title, hero_image...) |
| **Главная — Преимущества** | Advantages |
| **Главная — О компании** | Site Settings (about_*), Company stats |
| **Главная — Кейсы** | Cases (show_on_home=True) |
| **Главная — Отзывы** | Reviews (show_on_home=True) |
| **Главная — FAQ** | FAQ (is_active=True) |
| **Технология** | Technology + Steps + Operating conditions + Compatibilities + Certificates + Comparison rows |
| **Решения (список)** | Solutions |
| **Решение (детальная)** | Solutions + Solution advantages |
| **Материалы (список)** | Material categories |
| **Материалы (категория)** | Materials |
| **Материал (детальная)** | Materials |
| **Обучение** | Training + Key outcomes + Formats + Benefits + Supports |
| **Отличия** | Site Settings (hero) + Difference features + Technology differences |
| **Кейсы (список)** | Cases |
| **Кейс (детальная)** | Cases + Case images + Case result comparisons |
| **Статьи (список)** | Articles |
| **Статья (детальная)** | Articles (content CKEditor) |
| **Контакты** | Site Settings + Contact phones + Contact emails + Distributors |
| **FAQ** | FAQ |
| **Отзывы** | Reviews |
| **Политика конф.** | Privacy policy |
| **404** | Site Settings (not_found_*) |
| **Under Construction** | Site Settings (uc_*, under_construction_*) |
| **Форма «Any questions?»** | Site Settings (feedback_modal_*) |
