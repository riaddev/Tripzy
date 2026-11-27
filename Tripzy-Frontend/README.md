# Tripzy Frontend (Organized)

React 19 + Vite landing page with components split into separate files.

## Structure
- `src/App.jsx` — assembles page sections
- `src/components/layout/` — navigation and footer
- `src/components/sections/` — each homepage section
- `src/components/common/` — shared UI components
- `src/data/` — destination and package content
- `src/styles/global.css` — global design system and responsive styles

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

This is a frontend-only demo. Booking, newsletter delivery, login and AI itinerary generation need backend/API integration. Destination photos are real Wikimedia Commons photographs of Bangladeshi places (loaded from `thumb.wikimedia.org`, so an internet connection is needed); photographer and licence credits are listed in the site footer.


The stylesheet includes the matching component class selectors for the current React files. If you replace component markup, keep its CSS class names in sync.
