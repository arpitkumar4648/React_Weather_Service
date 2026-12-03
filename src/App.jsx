
import { useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

import "./App.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function App() {
  const [city, setCity] = useState("Dehradun");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "21f18179b2b633383293a043343a5f05";

  async function getWeather() {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setWeather(null);
    setLoading(true);

    try {
      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);

     if (!response.ok) {
  const errorData = await response.json();

  console.log("API Error:", errorData);

  throw new Error(
    `Error ${response.status}: ${errorData.message}`
  );
}

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const chartData = weather
    ? {
        labels: ["Morning", "Afternoon", "Evening", "Night"],
        datasets: [
          {
            label: "Temperature (°C)",
            data: [
              weather.main.temp - 3,
              weather.main.temp + 2,
              weather.main.temp,
              weather.main.temp - 4
            ],
            borderColor: "blue",
            backgroundColor: "lightblue",
            tension: 0.4,
            borderWidth: 2
          }
        ]
      }
    : null;

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>

      <div className="search">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />

        <button onClick={getWeather}>
          Get Weather
        </button>
      </div>

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>

          <h3>
            Temperature: {weather.main.temp} °C
          </h3>

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Condition: {weather.weather[0].description}
          </p>

          <h3>Temperature Chart</h3>

          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}
