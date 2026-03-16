# Backend Architecture

This document outlines the backend architecture, database, and authentication flow integrated into the Next.js App Router.

## Tech Stack
* **Runtime:** Next.js Route Handlers (`app/api/...`)
* **Database:** SQLite (Local, single-file database: `prisma/dev.db`)
* **ORM:** Prisma
* **Authentication:** Better Auth (Email & Password provider)

## Folder Structure

\`\`\`text
app/api/
├── auth/          # Better Auth catch-all route handler ([...all]/route.ts)
├── users/         # RESTful endpoints for user management (GET, POST, PUT, DELETE)
prisma/
├── schema.prisma  # Single source of truth for the database schema
├── dev.db         # The local SQLite database file (ignored in git)
lib/
├── prisma.ts      # Global instantiated Prisma Client
├── auth.ts        # Better Auth configuration and initialization
\`\`\`

## Conventions
1. **Database Access:** All database queries must go through the Prisma client. 
2. **Authentication:** - Better Auth handles session management automatically.
   - Server-side routes must verify user sessions and roles (Admin vs. User) using Better Auth's server-side session fetching before executing sensitive Prisma queries.
3. **Roles:** Because SQLite does not support Enums, the `role` field on the User model is a `String` constrained at the application level to either `"admin"` or `"user"`.
4. **Validation:** Use `zod` on Route Handlers to validate incoming `req.body` payloads before attempting to mutate the database.