import { useState } from "react";
import { mockWeatherData } from "./data";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [recent, setRecent] = useState([]);

  const handleSearch = (inputCity) => {
    const query = (inputCity || city).trim().toLowerCase();
    if (!query) return;

    const found = mockWeatherData.find(
      (c) => c.city.toLowerCase() === query
    );

    if (found) {
      setWeather(found);
      setError("");
      setRecent((prev) => {
        const updated = [found.city, ...prev.filter((i) => i !== found.city)];
        return updated.slice(0, 5);
      });
    } else {
      setWeather(null);
      setError("No data found for this city.");
    }
  };

  return (
    <div className="app">
      <h1>🌤 Weather Checker</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={() => handleSearch()}>Search</button>
      </div>

      <div className="result-box">
        {error && (
          <div className="error">
            ❌ {error}
          </div>
        )}

        {weather && (
          <div className="card">
            <h2>
              {weather.icon} {weather.city}, {weather.country}
            </h2>
            <p><b>{weather.temperature}°C</b> (Feels like {weather.feelsLike}°C)</p>
            <p>💧 Humidity: {weather.humidity}%</p>
            <p>💨 Wind Speed: {weather.windSpeed} km/h</p>
            <p>🌈 Condition: {weather.condition}</p>
          </div>
        )}
      </div>

      {recent.length > 0 && (
        <div className="recent">
          <h3>🕓 Recently Searched</h3>
          <div className="recent-list">
            {recent.map((r) => (
              <button key={r} onClick={() => { setCity(r); handleSearch(r); }}>{r}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
