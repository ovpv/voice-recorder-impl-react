# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A voice recorder application built with React 19, TypeScript, and Vite. The application is currently in early development (the default Vite scaffold is still in place).

## Commands

```bash
npm run dev       # Start dev server with HMR
npm run build     # Type-check (tsc -b) then bundle with Vite
npm run lint      # Run ESLint
npm run preview   # Preview the production build locally
```

No test runner is configured yet.

## Architecture notes

- **React Compiler** is enabled via `babel-plugin-react-compiler` through `@rolldown/plugin-babel` in [vite.config.ts](vite.config.ts). This means manual `useMemo`/`useCallback` memoization is generally unnecessary — the compiler handles it. Avoid adding manual memoization unless profiling proves it necessary.
- **TypeScript strict mode** is fully enabled with `noUnusedLocals`, `noUnusedParameters`, and `erasableSyntaxOnly`. All new code must satisfy these constraints.
- Entry point: [src/main.tsx](src/main.tsx) → [src/App.tsx](src/App.tsx).
- Static assets served from [public/](public/) (e.g., `icons.svg`, `favicon.svg`); imported assets live in [src/assets/](src/assets/).

## Claude-related artifacts

All Claude Code configuration (skills, agents, hooks, MCP config, docs) must be created under the **project-level** `.claude/` folder (i.e., `<repo-root>/.claude/`), never at the global/user level (`~/.claude/`).
