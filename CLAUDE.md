# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# First-time setup (install deps, generate Prisma client, run migrations)
npm run setup

# Development server (Next.js + Turbopack)
npm run dev

# Run all tests
npm run test

# Run a single test file
npx vitest run src/path/to/__tests__/file.test.tsx

# Reset the SQLite database
npm run db:reset

# Production build
npm run build
```

## Environment

The app runs without an Anthropic API key — a `MockLanguageModel` is used instead, returning static component code. To use Claude, add `ANTHROPIC_API_KEY` to `.env`.

The active model is set in `src/lib/provider.ts` (`MODEL` constant, currently `claude-haiku-4-5`).

## Code style

- Use comments sparingly. Only comment complex code.

## Architecture

UIGen is an AI-powered React component generator. Users describe components in chat; Claude generates/edits them via tool calls against a virtual file system; the result renders live in an iframe preview.

### Request flow

1. **Frontend** (`src/app/[projectId]/page.tsx` → `src/app/main-content.tsx`) sends chat messages + serialized VFS to `POST /api/chat`.
2. **API route** (`src/app/api/chat/route.ts`) reconstructs a `VirtualFileSystem`, calls `streamText` (Vercel AI SDK) with two tools, and streams the response back. On finish, saves messages + VFS state to the Prisma `Project` record.
3. **Claude tools** manipulate the VFS:
   - `str_replace_editor` (`src/lib/tools/str-replace.ts`) — create, view, and str_replace files.
   - `file_manager` (`src/lib/tools/file-manager.ts`) — rename, delete, list files.
4. **Live preview** transforms VFS files client-side via `src/lib/transform/jsx-transformer.ts` (Babel standalone), which compiles JSX/TSX in the browser and resolves cross-file imports into an executable module graph.

### Virtual File System

`src/lib/file-system.ts` — an in-memory tree of `FileNode` objects (files and directories). Serialized to JSON for persistence in the `Project.data` column and sent on each API request. Never writes to disk.

### Auth & persistence

- JWT-based sessions via `jose` (`src/lib/auth.ts`).
- Anonymous users can work but projects are only persisted for authenticated users.
- SQLite via Prisma. **Always refer to `prisma/schema.prisma` to understand the database structure.** `Project.messages` and `Project.data` are JSON strings stored as plain `String` columns.

### Key directories

| Path | Purpose |
|------|---------|
| `src/app/api/chat/` | Streaming AI endpoint |
| `src/lib/tools/` | Claude tool implementations |
| `src/lib/transform/` | Client-side JSX→JS compilation |
| `src/lib/prompts/` | System prompt for code generation |
| `src/lib/contexts/` | React contexts (file system state, etc.) |
| `src/actions/` | Next.js server actions (auth, project CRUD) |
| `prisma/` | Schema + SQLite migrations |

### Testing

Tests use Vitest + jsdom + `@testing-library/react`. Test files live in `__tests__` subdirectories next to the source they test. Coverage is focused on UI components; server actions and API routes have no tests.
