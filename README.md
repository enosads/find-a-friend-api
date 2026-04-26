# FindAFriend API — Pet Adoption System

A study project from the [Rocketseat](https://rocketseat.com.br) Node.js bootcamp. A REST API for a pet adoption platform built with SOLID principles and best practices.

## Tech Stack

**Core**
- Node.js 20+ + TypeScript
- Fastify — high-performance web framework
- Prisma — type-safe ORM
- @prisma/adapter-pg — PostgreSQL adapter for Prisma
- tsx — TypeScript executor for development

**Database & Utilities**
- PostgreSQL — relational database
- pg — PostgreSQL client driver
- dayjs — date/time manipulation library
- dotenv — environment variables loader

**Validation & Schema**
- Zod — runtime schema validation

**Authentication**
- @fastify/jwt — JWT-based authentication
- @fastify/cookie — HTTP-only cookie support for refresh tokens

**Testing & Quality**
- Vitest — unit testing framework with coverage
- Supertest — HTTP API integration testing
- Biome — fast linter and formatter

**Security & Build**
- bcryptjs — password hashing
- tsup — TypeScript bundler
- Docker — containerized PostgreSQL

## Database Schema

- **Org** — organizations (adoption centers) with contact info and location
- **Pet** — pets available for adoption with characteristics and requirements

## Features (Functional Requirements)

- [x] Organization registration
- [x] Organization authentication
- [x] Create pet listing
- [x] List pets by city
- [x] Filter pets by characteristics (age, size, energy level, independence, environment)
- [x] Get pet details
- [x] JWT authentication with refresh token

## Business Rules

- [x] No duplicate email registration for orgs
- [x] Org must have address and WhatsApp number
- [x] Every pet must be linked to an org
- [x] City is mandatory for listing pets
- [x] Pet filters (except city) are optional
- [x] Contact for adoption is via WhatsApp directly with the org

## Non-Functional Requirements

- [x] Passwords must be hashed (bcrypt)
- [x] PostgreSQL for data persistence
- [x] All lists paginated with 20 items per page
- [x] JWT-based authentication with refresh token via HTTP-only cookie
- [x] SOLID principles throughout the codebase

## Testing

### Test Structure

- **Unit tests** — business logic in `src/use-cases/*.spec.ts`
- **E2E tests** — API endpoints in `src/http/controllers/*.spec.ts`

### Schema Isolation

Tests use a custom Prisma Vitest environment (`prisma/vitest-environment-prisma/prisma-test-environment.ts`) that ensures complete data isolation:

- **Per-test schemas**: Each test file gets its own unique PostgreSQL schema
- **Automatic migrations**: Schema is initialized with `prisma migrate deploy`
- **Cleanup**: Schema is dropped after tests complete via `pg.Client`
- **No interference**: Test data never leaks between runs or test files

### Authentication in E2E Tests

Use the `createAndAuthenticateOrg()` helper from `src/utils/test/create-and-authenticate-org.ts` to avoid repetition:

```typescript
import { createAndAuthenticateOrg } from '@/utils/test/create-and-authenticate-org'

const { token } = await createAndAuthenticateOrg(app)

await request(app.server)
  .post('/pets')
  .set('Authorization', `Bearer ${token}`)
  .send({ name: 'Rex', age: 'YOUNG', ... })
```

### Running Tests

```bash
npm run test             # Run unit tests only
npm run test:watch       # Unit tests in watch mode
npm run test:e2e         # Run E2E tests only
npm run test:e2e:watch   # E2E tests in watch mode
npm run test:coverage    # Unit tests with coverage report
npm run test:ui          # Open Vitest interactive UI
```

## Getting Started

### Requirements

- Node.js 20+
- Docker

### Setup

```bash
# Install dependencies
npm install

# Start the database
docker compose up -d   # or manually: docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=docker -e POSTGRES_DB=findafriend postgres:16

# Run migrations
npx prisma migrate dev

# Start dev server
npm run dev
```

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
NODE_ENV=dev
JWT_SECRET=your-secret-key
DATABASE_URL="postgresql://docker:docker@localhost:5432/findafriend?schema=public"
```

## API Endpoints

### ORGs (Authentication)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/orgs` | ❌ | Register new org |
| POST | `/sessions` | ❌ | Authenticate org (login) |
| PATCH | `/token/refresh` | ❌ | Refresh access token |

### Pets

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/pets` | ✅ | Create pet listing |
| GET | `/pets?city=...` | ❌ | List pets by city (optional filters) |
| GET | `/pets/:petId` | ❌ | Get pet details |

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Lint source files |
| `npm run format` | Format source files |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run E2E tests |
| `npm run test:e2e:watch` | Run E2E tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:ui` | Open Vitest UI |
| `npm run studio` | Open Prisma Studio |

## Manual Testing

See [TESTE_MANUAL.md](./TESTE_MANUAL.md) for a complete step-by-step guide to test all endpoints using Insomnia.

Import the `insomnia.json` file into Insomnia to get pre-configured requests with all endpoints.

## CI/CD

GitHub Actions workflow runs on every push and pull request:
- Spins up PostgreSQL service
- Installs dependencies
- Runs Prisma migrations
- Runs unit tests
- Runs E2E tests

See [`.github/workflows/ci.yml`](.github/workflows/ci.yml) for details.

## Architecture

This project follows SOLID principles with a layered architecture:

- **Controllers** (`src/http/controllers/`) — HTTP request handlers
- **Use Cases** (`src/use-cases/`) — Business logic (decoupled from HTTP)
- **Repositories** (`src/repositories/`) — Data access abstraction (interface + implementations)
- **Middlewares** (`src/http/middlewares/`) — Authentication and authorization
- **Entities & Errors** — Domain models and custom exceptions

**Repository Pattern**: Each repository has an interface and two implementations:
- **In-Memory**: For unit tests (no database)
- **Prisma**: For production and E2E tests (real database with isolated schemas)

This allows testing business logic without a database and full integration testing with guaranteed data isolation.
