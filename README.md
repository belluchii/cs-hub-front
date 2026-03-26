# CS Hub Front

Frontend for sports/team follow up application.

## Tech Stack

- **Framework:** Vue 3
- **Build Tool:** Vite
- **Language:** TypeScript
- **Package Manager:** Bun
- **Routing:** Vue Router
- **Linting:** ESLint + OxLint
- **Formatting:** Prettier

## Project Structure

```
src/
├── assets/          # CSS and static assets
├── common/          # Reusable UI components
├── components/      # Page components
├── router/          # Route configuration
├── views/           # Main views
├── App.vue          # Root component
└── main.ts          # Entry point
```

## Getting Started

### Prerequisites

- Node.js 20+
- Bun

### Installation

```sh
bun install
```

### Run Development

```sh
bun dev
```

### Build

```sh
bun run build
```

### Lint

```sh
bun lint
```

## Semantic Versioning (Alpha)

Format: `MAJOR.MINOR.PATCH-alpha.X`

- **MAJOR:** Breaking changes
- **MINOR:** New features (backward compatible)
- **PATCH:** Bug fixes

## GitFlow Workflow

- `main` - Production
- `develop` - Integration
- `feature/*` - New features
- `fix/*` - Bug fixes

## License

MIT
