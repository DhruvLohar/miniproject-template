# miniproject-template

## How to use (quick flow)

1. Get your project idea clearly.
2. Go to any AI tool and ask it to generate a **comprehensive implementation prompt**.
3. Paste that prompt here and mention the repo docs (`BACKEND.md`, `FRONTEND.md`, `AI.md`) as context.
4. Start building fast (vibe coding), while keeping structure and quality from these docs.

## Run the project (minimal)

```bash
npm i
npx prisma migrate dev
npx prisma generate
npm run dev
```

Open `http://localhost:3000`.

## If Better Auth env vars are missing

Add this to `.env`:

```env
DATABASE_URL="file:./dev.db"
BETTER_AUTH_SECRET="replace-with-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
```

## Gemini API key (free tier), if using AI

Add this to `.env`:

```env
GOOGLE_GENAI_API_KEY="your-api-key"
```

### How to get the key (minimal)

1. Open: https://aistudio.google.com/app/api-keys
2. Create a new API key
3. Copy it into `.env` as `GOOGLE_GENAI_API_KEY`
