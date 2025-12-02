# The Ghostwriter's Ledger

**The Ghostwriter's Ledger** is a modern, high-end film review portfolio designed with a "Dark Editorial" aesthetic. It features glassmorphism UI elements, deep atmospheric gradients, and a fluid, responsive layout that feels like a premium digital magazine.

**Author:** Ashutosh

## 🌟 Features

### 🎨 Visual & Editorial
*   **Atmospheric Design:** Deep charcoal gradients and glassmorphism (frosted glass) cards.
*   **Typography:** Editorial serif headings (*Playfair Display*) paired with clean sans-serif body text (*Inter*).
*   **Parallax Background:** Dynamic background elements that move gently with scroll.
*   **Custom Cursor:** A bespoke cursor that reacts to interactive elements.
*   **Animations:** Staggered entrance animations and smooth transitions.
*   **Dark/Light Mode:** Full theming support with a "warm paper" light mode and "midnight" dark mode.

### 🛠 Functional
*   **Filter & Search:** Filter by genre or search review content instantly.
*   **Sorting:** Sort reviews by Year, Alphabetical order, or Runtime.
*   **Zen Mode:** A distraction-free reading experience that hides UI clutter.
*   **Favorites System:** Persistently save your favorite reviews (Local Storage).
*   **Audio Design:** Subtle, procedural sound effects for UI interactions (toggleable).
*   **Progressive Web App (PWA):** Installable on mobile devices with offline support.
*   **Dynamic Favicon:** The browser tab icon adapts to your system theme.

## 🚀 Tech Stack

*   **Core:** React 18 (via ES Modules)
*   **Styling:** Tailwind CSS (via CDN)
*   **Icons:** Lucide React
*   **Type Checking:** TypeScript
*   **Architecture:** Single-file component structure for portability.

## 🛠️ Setup & Deployment

This project is built to be extremely lightweight and requires no build step (Webpack/Vite is optional but not required for the provided single-file setup).

### Local Development
1.  Serve the directory using any static file server.
    *   VS Code: Use the "Live Server" extension.
    *   Python: `python3 -m http.server 8000`
    *   Node: `npx serve .`
2.  Open `http://localhost:8000` in your browser.

### Customization
*   **Reviews Data:** Edit the `REVIEWS_DATA` constant in `App.tsx` to add your own films.
*   **Author Name:** Update the signature line in `App.tsx` (currently "Words by Ashutosh").
*   **Colors:** Modify the `tailwind.config` script object in `index.html` to change the `editorial` color palette.

## 📱 PWA Support

The application includes a `manifest.json` and a Service Worker (`sw.js`). To test PWA features:
1.  Ensure you are serving the app over **HTTPS** (or `localhost`).
2.  Open DevTools -> Application -> Service Workers to verify registration.
3.  On mobile, tap "Add to Home Screen" to install.

## 📄 License

© 2025 Ashutosh. All rights reserved.
