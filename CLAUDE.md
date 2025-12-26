# Project Instructions for Claude

This is a Next.js application using the Untitled UI design system with Tailwind CSS.

## Rules Location

All project rules are maintained in `.cursor/rules/`. Read these files for detailed instructions:

| Rule File | Purpose |
|-----------|---------|
| `figma-analysis-workflow.mdc` | **Primary workflow** - Follow this when given Figma URLs |
| `button-component.mdc` | Figma → React mapping for Button |
| `radio-group-item-component.mdc` | Figma → React mapping for RadioGroup |
| `design-tokens.mdc` | Theme tokens and semantic colors |
| `untitled-ui-components.mdc` | Available components and installation |
| `figma-integration.mdc` | Figma MCP server usage |
| `mcp-server.mdc` | MCP server configuration |

## Quick Reference

- **Components**: `components/untitled-ui/` (exports from `index.ts`)
- **Theme**: `theme.css` - semantic tokens with `_hover` suffix
- **Icons**: `@untitledui/icons`
- **Install CLI**: `npx untitledui@latest add [name] -o`
- **Theme mode**: `next-themes` with `defaultTheme="light"`
