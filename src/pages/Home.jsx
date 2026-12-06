import { useEffect, useState } from "react";
import WeatherCard from "../components/WeatherCard.jsx";
import { cities } from "../data/cities.js";
import { getCurrentWeather } from "../services/weatherApi.js";

const STORAGE_KEY = "skycast-temperature-unit";

function readSavedUnit() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "F" ? "F" : "C";
  } catch {
    return "C";
  }
}

export default function Home() {
  const [selectedCityName, setSelectedCityName] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState(readSavedUnit);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedCity = cities.find((city) => city.name === selectedCityName) ?? cities[0];

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const result = await getCurrentWeather(selectedCity, controller.signal);
        setWeather(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load weather information.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [selectedCity]);

  function handleUnitChange(event) {
    const nextUnit = event.target.value;
    setUnit(nextUnit);
    try {
      localStorage.setItem(STORAGE_KEY, nextUnit);
    } catch {
      setError("Your browser could not save this preference.");
    }
  }

  return (
    <div className="page-container">
      <section className="hero">
        <p className="eyebrow">WEATHER AT A GLANCE</p>
        <h1>Understand the sky.<br /><span>Plan your day.</span></h1>
        <p className="hero-copy">
          Check current weather conditions across selected cities around the world.
        </p>
      </section>

      <section className="controls-panel" aria-label="Weather preferences">
        <div className="control-group">
          <label htmlFor="city-select">Choose a city</label>
          <select
            id="city-select"
            value={selectedCityName}
            onChange={(event) => setSelectedCityName(event.target.value)}
          >
            {cities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}, {city.country}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group unit-control">
          <label htmlFor="unit-select">Temperature unit</label>
          <select id="unit-select" value={unit} onChange={handleUnitChange}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
      </section>

      {loading && (
        <div className="status-panel" role="status">
          <span className="spinner" /> Loading weather for {selectedCity.name}...
        </div>
      )}
      {!loading && error && (
        <div className="error-panel" role="alert">
          <strong>Weather unavailable</strong>
          <p>{error}</p>
          <button className="secondary-button" onClick={() => setSelectedCityName(selectedCity.name)}>
            Try again
          </button>
        </div>
      )}
      {!loading && !error && weather && (
        <WeatherCard city={selectedCity} weather={weather} unit={unit} />
      )}

      <p className="data-note">
        Weather information is retrieved from Open-Meteo. Conditions may change over time.
      </p>
    </div>
  );
}