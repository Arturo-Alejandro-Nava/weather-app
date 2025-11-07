import React from 'react';

function WeatherDisplay({ weatherData, error }) {
  if (error) {
    return <div className="text-center text-red-100 bg-red-500 p-4 rounded-lg">{error}</div>;
  }

  if (!weatherData) {
    return <div className="text-center text-white"><p>Search for a city to see the weather.</p></div>;
  }

  const { name, main, weather } = weatherData;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="bg-white bg-opacity-20 backdrop-blur-lg p-6 rounded-lg shadow-lg text-white text-center">
      <h2 className="text-3xl font-bold">{name}</h2>
      <img src={iconUrl} alt={weather[0].description} className="mx-auto" />
      <p className="text-5xl font-light">{Math.round(main.temp)}°C</p>
      <p className="text-lg capitalize mt-2">{weather[0].description}</p>
    </div>
  );
}

export default WeatherDisplay;