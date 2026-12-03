# Task Manager frontend

Next.js App Router frontend using TypeScript and TanStack Query.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` (backend defaults to `http://localhost:3001/api`).
3. Start the app with `npm run dev`.

API helpers in `src/features` map to the existing Express routes. JWT tokens are sent as Bearer authorization headers. The token is currently read from localStorage; replace this with an auth context and a more complete session flow when building the login and registration screens.
