# Project Instructions for Claude

This is a Next.js application using the Untitled UI design system with Tailwind CSS.

## Rules Location

All project rules are maintained in `.cursor/rules/`. Read these files for detailed instructions:

| Rule File | Purpose |
|-----------|---------|
| `untitled-ui-components.mdc` | **Primary workflow** - Figma analysis, tokens, and component usage |
| `component-similarity-check.mdc` | Flag unnecessary variation proactively |
| `components/button.mdc` | Figma → React mapping for Button |
| `components/radio-group.mdc` | Figma → React mapping for RadioGroup |
| `mcp-server.mdc` | MCP server configuration |

## Quick Reference

- **Components**: `components/untitled-ui/` (exports from `index.ts`)
- **Theme**: `theme.css` - semantic tokens with `_hover` suffix
- **Icons**: `@untitledui/icons`
- **Install CLI**: `npx untitledui@latest add [name] -o`
- **Theme mode**: `next-themes` with `defaultTheme="light"`
