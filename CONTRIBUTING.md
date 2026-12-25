# Contributing to Corne Companion

Thank you for your interest in contributing to Corne Companion! 🦄

## Development Setup

```bash
# Clone and enter
git clone https://github.com/patbaumgartner/corne-companion-windows.git
cd corne-companion-windows

# Install dependencies
npm ci

# Start development server
npm run dev

# Run Tauri app
npm run tauri:dev

# Run type checking
npm run typecheck

# Run tests
npm run test
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Starts Vite dev server at http://localhost:5173 |
| `npm run build` | Type-checks and builds production assets |
| `npm run tauri:dev` | Launches Tauri development window |
| `npm run tauri:build` | Builds Windows installer (requires Windows or MinGW) |
| `npm run typecheck` | TypeScript validation |
| `npm run lint` | ESLint analysis |
| `npm run lint:fix` | Auto-fix ESLint issues |
| `npm run format` | Prettier formatting |
| `npm run test` | Run Vitest tests |
| `npm run test:coverage` | Tests with 100% coverage gate |

## Code Style

- **TypeScript**: Strict mode enabled (`noUnusedLocals: false`, `noUnusedParameters: false`)
- **Formatting**: Prettier with 100 char print width, single quotes, trailing commas
- **Imports**: Type imports (`import type`) preferred for interfaces
- **Naming**: Follow React conventions, descriptive variable names

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes
3. Ensure `npm run check` passes (typecheck + lint + format + tests + build)
4. Add tests for new functionality
5. Update documentation if needed
6. Submit PR with clear description

## Reporting Issues

When reporting issues, please include:

- OS version (Windows 10/11)
- Node.js version (`node -v`)
- npm version (`npm -v`)
- Rust version (`rustc --version`)
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if helpful

## License

By contributing, you agree your contributions will be licensed under MIT.