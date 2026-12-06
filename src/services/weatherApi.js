const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCurrentWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m,relative_humidity_2m,weather_code",
    timezone: "auto"
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`Weather service returned ${response.status}. Please try again.`);
  }

  const data = await response.json();
  if (!data.current) {
    throw new Error("The weather service did not return current conditions.");
  }

  return {
    temperatureC: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
    observedAt: data.current.time,
    temperatureUnit: data.current_units?.temperature_2m ?? "°C"
  };
}