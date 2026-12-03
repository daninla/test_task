# Менеджер завдань

Вебзастосунок для керування завданнями. Користувачі можуть реєструватися, входити в акаунт, створювати й редагувати завдання, змінювати їхній статус, видаляти завдання та фільтрувати список.

## Технології

- Next.js і React
- TypeScript
- TanStack Query
- CSS Modules
- Express API з JWT-автентифікацією

## Запуск frontend

Потрібні Node.js і npm.

```bash
npm install
```

Створіть файл `.env.local` у папці `frontend` і вкажіть адресу backend:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Запустіть сервер розробки:

```bash
npm run dev
```

Відкрийте [http://localhost:3000](http://localhost:3000).

## Команди

```bash
npm run dev    # запуск у режимі розробки
npm run build  # створення production-збірки
npm run start  # запуск production-збірки
npm run lint   # перевірка ESLint
```

## Структура frontend

- `src/app` — сторінка, кореневий layout і глобальні стилі
- `src/components` — UI-компоненти та їхні CSS Modules
- `src/features/auth` — запити для входу й реєстрації
- `src/features/tasks` — API-функції та TanStack Query хуки для завдань
- `src/lib` — спільний API-клієнт і робота з сесією
- `src/providers` — провайдер TanStack Query

## Backend API

Frontend очікує backend за адресою з `NEXT_PUBLIC_API_URL`.

- `POST /auth/register` — реєстрація
- `POST /auth/login` — вхід
- `GET /tasks` — список завдань
- `GET /tasks?status=todo` — фільтрація за статусом
- `POST /tasks` — створення
- `PUT /tasks/:id` — оновлення
- `DELETE /tasks/:id` — видалення

Для запитів до `/tasks` використовується JWT у заголовку `Authorization: Bearer <token>`.