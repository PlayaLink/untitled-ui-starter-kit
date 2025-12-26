# Untitled UI + Next.js App

A Next.js application powered by [Untitled UI](https://www.untitledui.com/react), a comprehensive React component library.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or bun

### Installation

The project dependencies are already installed. To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your app.

## 📦 What's Included

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4.1** with Untitled UI theme
- **React Aria Components** for accessibility
- **next-themes** for dark mode support
- **Untitled UI Icons** package

## 🎨 Adding Untitled UI Components

Untitled UI components are not included as a package - you copy/paste them from the documentation:

1. Visit the [Untitled UI Component Library](https://www.untitledui.com/react)
2. Browse components (Buttons, Inputs, Cards, etc.)
3. Copy the component code from the documentation
4. Paste it into your `components` directory
5. Import and use in your pages

### Example Component Structure

```
components/
  base/
    buttons/
      button.tsx
    input/
      input.tsx
```

## 🌙 Dark Mode

Dark mode is configured and ready to use. The theme toggle is demonstrated on the home page. Components automatically adapt to the current theme using CSS variables.

## 📁 Project Structure

```
.
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page
├── components/untitled-ui/ # Untitled UI components
├── providers/              # React providers
│   ├── route-provider.tsx # React Aria routing
│   └── theme-provider.tsx # Dark mode theme
├── globals.css             # Main CSS file (imports theme.css)
├── theme.css               # Design tokens & theme variables
├── typography.css          # Prose/typography styles
└── package.json           # Dependencies
```

## ⚙️ Configuration

### Tailwind CSS v4.1

With Tailwind CSS v4.1, configuration is done directly in CSS files rather than a `tailwind.config.js` file. The theme is defined in `/theme.css` and imported via `/globals.css`.

### Theme Configuration

The `/theme.css` file contains all Untitled UI design tokens including:
- Base colors (brand, gray, error, warning, success, etc.)
- Semantic tokens (text, border, background, foreground colors)
- Typography scale, shadows, radius, breakpoints
- Dark mode overrides (in `.dark-mode` block)

To update design tokens, edit `/theme.css` directly. All components using Tailwind utilities or CSS variables will automatically reflect changes.

## 📚 Resources

- [Untitled UI Documentation](https://www.untitledui.com/react)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/)

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📝 Notes

- Interactive components require the `"use client"` directive
- Components are copied from Untitled UI docs, not installed via npm
- The theme system uses CSS variables for seamless dark mode
- React Aria Components provide accessibility out of the box







