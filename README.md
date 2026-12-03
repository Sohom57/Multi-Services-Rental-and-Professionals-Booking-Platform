<div align="center">
  <img src="docs/readme-hero.svg" alt="Lagbe? — a 3D-inspired preview of the services and professionals marketplace" width="100%" />
  <br />
  <h1>Lagbe? — Rental &amp; Booking Services</h1>
  <p><strong>Find a helping hand. Book a service. Rent what you need.</strong></p>
  <p>A React marketplace for discovering local professionals and rental services.</p>

  <p>
    <a href="https://sohom57.github.io/Multi-Services-Rental-and-Professionals-Booking-Platform/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-1D8A91?style=for-the-badge&logo=github" alt="Live demo on GitHub Pages" /></a>
    <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  </p>
</div>

---

## ✨ What you can do

| Discover | Book | Build your presence |
|:--|:--|:--|
| Browse professionals and service profiles | Explore booking flows and saved booking views | Sign in with Firebase Authentication |
| View availability, experience, fees, and profile details | Review common questions on the FAQ page | Post professional services and rental listings |
| Explore local rental and service categories | View booking summaries and charts | Manage your profile |

> **Live preview note:** GitHub Pages serves the frontend only. The home catalogue, professional profiles, and FAQ can use the bundled sample data. Booking, account data, and listing changes need the Express API and MongoDB to be deployed separately.

## 🧊 How it fits together

```mermaid
flowchart LR
    Visitor[Visitor's browser]
    Client[React + Vite client]
    Sample[(Bundled JSON catalogue)]
    Firebase[Firebase Authentication]
    API[Express API]
    Mongo[(MongoDB Atlas)]

    Visitor --> Client
    Client -->|Static preview| Sample
    Client -->|Sign-in| Firebase
    Client -->|API-backed features| API
    API --> Mongo
```

## 🗂️ Project map

```text
.
├── .github/workflows/static.yml     # Build and deploy the frontend to GitHub Pages
├── Rental Client/                   # Primary React + Vite application
│   ├── public/                      # Static catalogue and FAQ JSON
│   └── src/                         # Routes, pages, components, and Firebase setup
├── Rental Server/                   # Express API and MongoDB connection
├── Final Lab Project Client/        # Additional client project copy
├── Lab Final Project Server/        # Additional server project copy
└── docs/readme-hero.svg             # Custom README artwork
```

## 🚀 Run locally

### Frontend

```powershell
cd "Rental Client"
npm ci
npm run dev
```

The client uses `http://localhost:3000` for API requests during development. You can override it with `VITE_API_URL` in a `Rental Client/.env` file.

### Backend

For API-backed account, booking, or listing features, start the server in a separate terminal:

```powershell
cd "Rental Server"
npm ci
npm start
```

Create a `Rental Server/.env` file with your MongoDB credentials before starting the API:

```dotenv
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
```

Keep credentials private; do not commit `.env` files.

## 🌐 Deploy to GitHub Pages

1. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
2. Push changes to `main` (or manually run the Pages workflow from the Actions tab).
3. The deployed site will be available at [the GitHub Pages project URL](https://sohom57.github.io/Multi-Services-Rental-and-Professionals-Booking-Platform/).

The workflow builds [`Rental Client`](Rental%20Client/) and configures the repository subpath, route fallback, and static assets for Pages.

To connect the deployed frontend to a separately hosted API, add a repository Actions **variable** named `VITE_API_URL` with the API's base URL. GitHub Pages cannot host the Express server or database.

## 🧰 Tech stack

**Frontend:** React 19 · React Router 7 · Vite 6 · Tailwind CSS 4 · DaisyUI · Recharts  
**Services:** Firebase Authentication · Express 5 · MongoDB

---

<div align="center">
  <strong>Made for finding the right help, right when you need it.</strong>
</div>
