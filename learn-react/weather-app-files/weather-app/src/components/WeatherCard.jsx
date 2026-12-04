function WeatherCard({ city, weather, unit }) {
  const symbol = unit === 'celsius' ? 'C' : 'F'

  return (
    <div className="weather-card">
      <h2 className="city-name">{city}</h2>
      <p className="temp">
        {weather.temp} &deg;{symbol}
      </p>
      <p>Humidity: {weather.humidity}%</p>
      <p>Conditions: {weather.condition}</p>
    </div>
  )
}

export default WeatherCard
