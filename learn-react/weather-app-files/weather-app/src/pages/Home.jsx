import { useState, useEffect } from 'react'
import useWeather from '../api/useWeather.jsx'
import WeatherCard from '../components/WeatherCard.jsx'

const cities = [
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'Paris', lat: 48.85, lon: 2.35 },
  { name: 'Cairo', lat: 30.04, lon: 31.24 },
]

function Home() {
  // London is the default city
  const [cityName, setCityName] = useState('London')

  // read the saved unit from local storage when the page first loads
  const [unit, setUnit] = useState(() => {
    const saved = localStorage.getItem('unit')
    return saved === 'fahrenheit' ? 'fahrenheit' : 'celsius'
  })

  const city = cities.find((c) => c.name === cityName)
  const { weather, loading, error } = useWeather(city, unit)

  // save the unit every time it changes
  useEffect(() => {
    localStorage.setItem('unit', unit)
  }, [unit])

  function toggleUnit() {
    setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius')
  }

  return (
    <div className="page">
      <h1>Weather Dashboard</h1>

      <div className="controls">
        <label htmlFor="city">Choose a city: </label>
        <select
          id="city"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
        >
          {cities.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <button className="unit-btn" onClick={toggleUnit}>
          Switch to {unit === 'celsius' ? 'Fahrenheit' : 'Celsius'}
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <WeatherCard city={cityName} weather={weather} unit={unit} />
      )}
    </div>
  )
}

export default Home
