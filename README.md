# Hari Tours

A React + Vite front-end for a travel/tour packages business — showcasing tour packages, trip details, and a simple way for visitors to get in touch.

## Preview

- **Home** — landing page introducing the tours business
- **Packages** — browse available tour packages
- **Detail** — full details for a selected package
- **About** — information about the business
- **Contact** — a contact page, plus a floating WhatsApp button (`WAFab`) for quick chats from any page

## Tech Stack

React 19, Vite, ESLint. Plain CSS (`App.css`, `index.css`) — no UI framework or router dependency yet.

## Project Structure

- `src/pages/` — `HomePage`, `PackagesPage`, `DetailPage`, `AboutPage`, `ContactPage`
- `src/components/` — `Navbar`, `Footer`, `WAFab` (WhatsApp floating action button)
- `src/data/data.js` — tour package data
- `src/assets/` — trip/package images

## Getting Started

```
npm install
npm run dev
```

Other scripts:

```
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```
