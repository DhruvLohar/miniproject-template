# Backend Architecture (Scalable Template)

This backend is intentionally designed as a reusable template.  
You can use it as-is for small projects and scale it into larger products by adding new feature modules without changing the core architecture.

> Context-doc policy: Do not create additional context `.md` files beyond `BACKEND.md`, `FRONTEND.md`, and `AI.md`. Keep these three files updated whenever new logic is added or curated for the project.

## Tech Stack
* **Runtime:** Next.js Route Handlers (`app/api/...`)
* **Database:** SQLite (Local, single-file database: `prisma/dev.db`)
* **ORM:** Prisma
* **Authentication:** Better Auth (Email & Password provider)

## Template Goals
1. **Feature-first growth:** Add APIs by feature (auth, users, billing, projects, etc.) while keeping shared infrastructure centralized.
2. **Clear ownership boundaries:** Auth/session logic stays in `lib/auth.ts`, DB access stays in Prisma-backed modules.
3. **Production-ready evolution path:** Start with SQLite locally; swap datasource/provider for PostgreSQL/MySQL when scaling.

## Folder Structure

\`\`\`text
app/api/
├── auth/          # Better Auth catch-all route handler ([...all]/route.ts)
├── users/         # Example REST endpoints for user management
├── <feature>/     # Add new feature route handlers by domain
prisma/
├── schema.prisma  # Single source of truth for the database schema
├── dev.db         # The local SQLite database file (ignored in git)
lib/
├── prisma.ts      # Global instantiated Prisma Client
├── auth.ts        # Better Auth configuration and initialization
\`\`\`

## Recommended Structure for New Features

\`\`\`text
app/api/<feature>/route.ts        # HTTP handler
lib/<feature>/service.ts          # Business logic
lib/<feature>/schema.ts           # zod validation schemas
lib/<feature>/repository.ts       # Prisma queries (optional split for larger domains)
\`\`\`

## Conventions
1. **Database Access:** All DB queries go through Prisma. No raw SQL in route handlers unless strictly necessary.
2. **Authentication:** Better Auth handles session lifecycle. Sensitive routes must verify server-side session/role before executing mutations.
3. **Roles:** Because SQLite does not support Enums, the `role` field on the User model is a `String` constrained at the application level to either `"admin"` or `"user"`.
4. **Validation:** Validate request payloads with `zod` before business logic or Prisma writes.
5. **Scalability Rule:** Keep route handlers thin; move reusable logic into `lib/<feature>` modules to avoid monolith handlers.
