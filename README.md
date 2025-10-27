# Recipe Planner PWA

## Overview
Recipe Planner is a Progressive Web App (PWA) designed to help home cooks organize their favorite recipes and build grocery lists easily. The app works both online and offline, providing a smooth and reliable user experience. It is also installable on mobile devices and desktops.

## Features
- Add, view, and delete recipes.
- Generate a buy list based on the number of portions you want to cook.
- Offline support for recipes and buy lists using a service worker.
- Responsive design optimized for desktop, tablet, and mobile.
- Navigation with Materialize CSS.
- Installable as a PWA

## PWA Implementation
### Service Worker
- The app includes `service-worker.js`, which enables offline functionality by caching essential resources:
  - HTML pages (`index.html`, `/pages/*.html`)
  - CSS (`css/style.css`)
  - JavaScript files (`js/*.js`)
  - Images and icons (`img/*`)
- The service worker handles `fetch` events to serve cached content when the user is offline.
- Old caches are cleaned up during activation to ensure users always get the latest version.

### Caching Strategy
- Pre-caches essential assets during service worker installation:
  - HTML pages, CSS, JS files, and images/icons
- Uses a cache-first strategy. Serves cached resources if available, fetches from network if not
- Provides an offline fallback page (`offline.html`) when the network is unavailable
- Cleans up old caches during activation to ensure users get the latest version

### Web App Manifest
- The `manifest.json` file provides metadata for the PWA:
  - `name`, `short_name`, and `description`
  - `start_url` points to `index.html`
  - `display` mode is set to `standalone`
  - `background_color` and `theme_color` match the app’s design
  - `icons` include both `192x192` and `512x512` sizes 


#### File Structure
RecipePlannerPWAApp/
│
├── css/
│   └── style.css
│
├── js/
│   ├── add-recipe.js
│   ├── all-recipe.js
│   ├── buy-list.js
│   ├── navbar.js
│   ├── recipe.js
│   └── service-worker-register.js
│
├── img/                     
│
├── pages/
│   ├── about.html
│   ├── add-recipe.html
│   ├── all-recipes.html
│   ├── buy-list.html
│   ├── offline.html
│   └── recipe.html
│
├── node_modules/
|
├── index.html
├── manifest.json
├── package.json
├── package-lock.json
├── saved-recipes.json
├── server.js
├── service-worker.js
└── README.md

By: Nicholas Pollard
Class: INF 654
PWA App Prototype
---
