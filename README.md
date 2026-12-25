# Nass Auto Keys site

## Стартиране
```bash
npm install
npm run dev
```
Отвори: http://localhost:3000

## Галерия
За да качиш снимки в галерията:
1. Отвори папката `public/gallery`
2. Копирай снимките вътре
3. Кръсти ги:
   - `gallery-1.jpg`
   - `gallery-2.jpg`
   - `gallery-3.jpg`
   - до `gallery-8.jpg`
4. Рестартирай сайта с `npm run dev`

## Facebook
Добавена е Facebook страницата:
https://www.facebook.com/share/1AL6YXibfQ/

## Google Business
В `.env.example` има ред:
`NEXT_PUBLIC_GOOGLE_BUSINESS_URL=`

Смени го с реалния линк към твоя Google Business профил, когато го имаш. В момента е сложено търсене в Google за Nass Auto Keys Stara Zagora.

## Gmail форма
Не използвай основната Gmail парола. Трябва Gmail App Password.
Копирай `.env.example` като `.env.local` и попълни:
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `MAIL_TO`

## SEO актуализация – 25.12.2026
Запазени са основната страница, заглавието, галерията и API маршрутът за запитвания.
- Официалният адрес е https://www.nassautokeys.bg/.
- JSON-LD LocalBusiness има постоянен адрес и улица.
- Началната и четирите нови страници имат собствен canonical.
- Публичните файлове са public/sitemap.xml и public/robots.txt.
- Нови адреси: /mercedes, /bmw, /izgubeni-klyuchove, /klonirane-na-kompyutri.
- На по-тесни екрани контактните бутони са под съдържанието, а не върху него.

### Публикуване
1. Разархивирайте ZIP файла. Качете съдържанието на основната папка в СЪЩОТО GitHub хранилище, без допълнителна външна папка.
2. Запазете съществуващите Vercel Environment Variables за Gmail – не въвеждайте пароли в кода или GitHub.
3. След commit проверете дали Vercel е създал успешен Production deployment и домейнът е насочен към него.
4. Проверете https://www.nassautokeys.bg/sitemap.xml и https://www.nassautokeys.bg/robots.txt, както и 4-те нови страници.
5. В Google Search Console потвърдете собствеността над nassautokeys.bg, подайте sitemap.xml и използвайте URL Inspection за началната страница и новите важни страници. Google решава кога да ги индексира.

При публикуване няма нужда от нов проект във Vercel. Не качвайте node_modules, .next или .env.local.
