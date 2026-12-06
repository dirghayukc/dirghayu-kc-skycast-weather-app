import { getWeatherDescription, getWeatherSymbol } from "../utils/weatherCodes.js";

export default function WeatherCard({ city, weather, unit }) {
  const temperature = unit === "F"
    ? (weather.temperatureC * 9) / 5 + 32
    : weather.temperatureC;

  const formattedTime = weather.observedAt
    ? new Date(weather.observedAt).toLocaleString()
    : "Not available";

  return (
    <section className="weather-card" aria-live="polite">
      <div className="weather-card-top">
        <div>
          <p className="eyebrow">CURRENT WEATHER</p>
          <h2>{city.name}, {city.country}</h2>
          <p className="muted">Latest available conditions</p>
        </div>
        <span className="weather-symbol" role="img" aria-label={getWeatherDescription(weather.weatherCode)}>
          {getWeatherSymbol(weather.weatherCode)}
        </span>
      </div>

      <div className="temperature">
        {Math.round(temperature)}<span>°{unit}</span>
      </div>
      <p className="condition">{getWeatherDescription(weather.weatherCode)}</p>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <div><p className="detail-label">Humidity</p><strong>{weather.humidity}%</strong></div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌡️</span>
          <div><p className="detail-label">Temperature</p><strong>{Math.round(temperature)}°{unit}</strong></div>
        </div>
      </div>
      <p className="updated">Observation time: {formattedTime}</p>
    </section>
  );
}