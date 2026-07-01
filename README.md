# First React App

A simple portfolio-style React application built with Vite and Tailwind CSS.

## Project Overview

- Uses React 19 and Vite for fast development and production builds
- Includes a responsive hero section, navigation bar, and footer
- Displays a local profile image from `src/assets/profile.jpg`
- Uses Tailwind CSS for styling

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

- `src/main.jsx` — app entry point
- `src/App.jsx` — main app component
- `src/components/Navbar.jsx` — navigation bar
- `src/components/Hero.jsx` — hero/profile section
- `src/components/Footer.jsx` — footer
- `src/assets/profile.jpg` — local profile image
- `src/index.css` — global styles and Tailwind import

## Notes

- The app uses Vite's `type="module"` entry in `index.html`
- The local profile picture is imported directly into the hero component
- Tailwind CSS is configured through `@tailwindcss/vite`

## License

This project is provided as-is for learning and demo purposes.

## Deploy Link
https://deft-kheer-cb8876.netlify.app/