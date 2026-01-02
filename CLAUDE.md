# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a TypeScript MCP (Model Context Protocol) server that provides access to Godot engine documentation. The server implements the MCP specification to provide tools that search and retrieve Godot class documentation.

## Essential Commands

**Development:**
```bash
npm run dev          # Watch mode compilation
npm run build        # Compile TypeScript to dist/
npm run start        # Run compiled server
```

**Quality Assurance:**
```bash
npm run lint         # ESLint with TypeScript support
```

**All commands run automatically in CI via GitHub Actions on pushes to main.**

## MCP SDK Implementation Notes

**Tool Registration:**
- Use `server.registerTool(name, { title, description, inputSchema }, callback)`
- Input schema uses Zod validators: `{ paramName: z.string().optional().describe("...") }`
- Tool callbacks return `{ content: [{ type: "text", text: string }] }`

**Documentation System (`src/docs/`):**
- `index.ts` - DocsIndex singleton managing lazy initialization and caching
- `fetcher.ts` - Downloads/caches Godot XML documentation from GitHub
- `parser.ts` - Parses Godot XML documentation files into TypeScript types
- `search.ts` - Full-text search across classes, methods, properties, signals, constants
- `format.ts` - Converts Godot BBCode markup to readable text
- `types.ts` - Type definitions for GodotClass, GodotMethod, GodotProperty, etc.
- `version.ts` - Godot version detection and GitHub ref mapping
