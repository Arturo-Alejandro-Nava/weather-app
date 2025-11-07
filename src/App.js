import React, { useState } from 'react';
import axios from 'axios';
import './App.css'; // We're not using App.css, but this will become index.css
import SearchBar from './SearchBar';
import WeatherDisplay from './WeatherDisplay';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = '2504308b186379ab4db07ad2937a8723'; // <-- Remember to use your key!

  const fetchWeather = async (city) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setWeatherData(response.data);
      setError(null);
    } catch (err) {
      setError('City not found. Please try again.');
      setWeatherData(null);
    }
  };

  return (
    // Main container with a gradient background
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex flex-col items-center p-4">
      <div className="w-full max-w-md">
        <header className="text-white text-center my-8">
          <h1 className="text-5xl font-bold">Weather App</h1>
        </header>
        <main>
          <SearchBar onSearch={fetchWeather} />
          <WeatherDisplay weatherData={weatherData} error={error} />
        </main>
      </div>
    </div>
  );
}

export default App;

