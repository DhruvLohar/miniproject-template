# miniproject-template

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
