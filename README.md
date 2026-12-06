# SkyCast – Multi-Page Weather App

A responsive React weather application featuring client-side routing, live weather data from Open-Meteo, and a temperature preference saved in Local Storage.

## Features
- Home, About, and Contact routes using React Router.
- Shared responsive navigation bar.
- Six selectable cities: Kathmandu, London, New York, Tokyo, Sydney, and Dubai.
- Current temperature, relative humidity, weather description, and observation time.
- Celsius/Fahrenheit preference persisted in Local Storage.
- Loading and error states for weather requests.
- Accessible contact form with explicitly associated labels.
- Responsive layout for desktop, tablet, and mobile.

## Technology
React, Vite, React Router DOM, JavaScript, CSS, Open-Meteo API, and browser Local Storage.

## Run locally
```bash
npm install
npm run dev
```
Open the local address printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deployment
The app is deployed to GitHub Pages at
https://dirghayukc.github.io/dirghayu-kc-skycast-weather-app/.
Pushing to the `main` branch triggers the GitHub Actions deployment workflow.

## API
The application uses the Open-Meteo forecast endpoint:
`https://api.open-meteo.com/v1/forecast`

It requests current temperature, relative humidity, and weather code using each city's latitude and longitude. The basic endpoint used here does not require an API key, so no environment variables are needed.

## Project structure
```text
src/
  components/    Shared Navbar and WeatherCard
  data/          City coordinates
  pages/         Home, About, Contact, NotFound
  services/      Open-Meteo request function
  utils/         Weather-code descriptions
  App.jsx
  main.jsx
  index.css
```

## Notes
- Weather data requires an internet connection and availability of Open-Meteo.
- The contact form currently performs client-side validation and displays a confirmation message. It does not send messages to a server.
- For direct links such as `/about` on a production host, configure the host to serve `index.html` as a fallback for application routes.
