# HERO.IO — App Discovery & Installation Hub

HERO.IO is a responsive web application built with **React**, **Vite**, **Tailwind CSS**, **daisyUI**, and **React Router**, designed for browsing curated apps, viewing detailed ratings and metrics, and managing installed apps locally.

## ✨ Key Features

- **Home & Trending Showcase:** Highlighted hero section, quick navigation, and featured apps grid.
- **Full App Catalog (`/apps`):** Browse all 24 curated applications with instant search and smooth card interactions.
- **App Details & Analytics (`/apps/:id`):** View download counts, average ratings, total reviews, interactive rating breakdowns, and full app descriptions.
- **Local Installation Manager (`/installation`):** Install apps with `localStorage` persistence and instant toast notifications.
- **Responsive UI & Glassmorphic Footer:** Clean card layouts with fallback image handling and a dark glassmorphic footer.

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS, daisyUI
- **Routing & State:** React Router, React Hooks, `localStorage`
- **Data:** `public/apps.json`

## 📂 Project Structure

```text
hero-io-app/
├── public/
│   └── apps.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AppCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   └── RatingChart.jsx
│   ├── pages/
│   │   └── AppDetails.jsx
│   └── main.jsx
└── package.json