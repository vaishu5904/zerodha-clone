# Zerodha Clone

## About the project

I built this project as a responsive, single-page Zerodha-inspired investment platform landing page. It uses React and Vite, with custom CSS for the layout, styling, and mobile breakpoints. The page brings together a navigation bar, an investment-focused hero, a market snapshot, a product introduction, and a footer.

This is an independent frontend demonstration project. It does not connect to Zerodha services, provide live market data, or create investment accounts.

## Project modules

### Module 1: Project setup and layout

- Set up the app with Vite and React.
- Added the HTML entry point and React mounting point.
- Organized the page into announcement, header/navigation, hero, market snapshot, product and feature sections, project notes, and footer areas.
- Applied foundational CSS, including `box-sizing`, a body margin reset, shared color variables, and a reusable container layout.

### Module 2: Hero section and navigation

- Built a sticky navigation bar with links and an account call to action.
- Added a mobile menu button that opens and closes the navigation on smaller screens.
- Created a hero section with a headline, calls to action, trust note, and portfolio illustration.
- Added a market snapshot directly beneath the hero.
- Connected navigation and footer links to sections on the page.

### Module 3: Feature and content sections

- Added a product introduction and feature-card section using a responsive grid.
- Rendered feature cards and market snapshot entries from the `featureData` and `marketData` arrays in `src/App.jsx`, rather than repeating their markup.
- Used CSS Grid and Flexbox to arrange the hero, market snapshot, and product content.
- The market figures and portfolio illustration are static demonstration values; there are no live market-data integrations.

### Module 4: Footer, responsive polish, and deployment

- Added a multi-column footer with project navigation, legal notes, and a project disclaimer.
- Added responsive breakpoints for tablet and mobile layouts in `src/styles.css`, including a single-column feature layout on smaller screens.
- Configured Vite scripts for development, production builds, and local production previews.
- The app is ready to deploy as a static Vite site, but has not yet been published to a hosting provider.

## Technologies used

- React
- Vite
- JavaScript (JSX)
- CSS

## Run the project locally

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite serves the app at `http://127.0.0.1:4173`.

Create and preview a production build:

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Deployment

**Existing Vercel deployment:** [Open the deployment](https://zerodha-clone-6kfs5o10o-vaishnavialladi05-1141.vercel.app/) *(currently protected by Vercel sign-in; not publicly viewable).*

Redeploy after pushing the latest source and make the deployment public in Vercel to share an accessible live demo. To connect or deploy the project, import the repository into Vercel or Netlify and use the following Vite build settings:

- **Build command:** `npm run build`
- **Publish/output directory:** `dist`

No environment variables or backend services are required for this frontend demo. Complete the host's deployment flow to receive a public URL.

## Project structure

```text
.
├── index.html          # HTML entry point and page metadata
├── src/
│   ├── App.jsx         # Page sections and market snapshot data
│   ├── main.jsx        # React application entry point
│   └── styles.css      # Global styles and responsive layouts
└── package.json        # Dependencies and Vite scripts
```

## Learning outcomes

This project demonstrates how I planned a page as React sections, built responsive layouts with CSS Grid and Flexbox, used component state for a mobile navigation menu, rendered repeated feature and market content from data, and prepared a Vite app for static hosting.
