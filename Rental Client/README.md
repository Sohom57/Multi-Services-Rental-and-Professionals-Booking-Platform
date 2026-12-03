# Lagbe? — Rental & Booking Services

This React/Vite client is deployed to GitHub Pages from the repository's `main` branch by `.github/workflows/static.yml`. The workflow installs this folder's dependencies, builds the site with the repository Pages URL as its base path, and publishes the generated `dist` directory.

## Local development

```sh
npm ci
npm run dev
```

The local app uses the API at `http://localhost:3000`. Start the server in `../Rental Server` as well if you need account, booking, or listing features.

## GitHub Pages

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. Each push to `main` will build and deploy the `Rental Client` app. The homepage, professionals catalogue, profiles, and FAQ are available without a backend; the professionals catalogue uses `public/DoctorsData.JSON` in this mode.

To enable API-backed features on the live site, deploy the server separately and add a repository Actions variable named `VITE_API_URL` containing its base URL (for example, `https://api.example.com`). The Pages workflow passes that variable to the Vite build. GitHub Pages only hosts the frontend; it does not run the Express server or MongoDB.
