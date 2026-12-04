import { useState, useEffect } from 'react'

// weather codes from open-meteo turned into words
const codes = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Fog with frost',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  80: 'Light rain showers',
  81: 'Rain showers',
  82: 'Heavy rain showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with heavy hail',
}

function useWeather(city, unit) {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    // ignore is here so an old request cant overwrite a newer one
    let ignore = false

    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=' +
      city.lat +
      '&longitude=' +
      city.lon +
      '&current=temperature_2m,relative_humidity_2m,weather_code' +
      '&temperature_unit=' +
      unit

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Request failed')
        }
        return res.json()
      })
      .then((data) => {
        if (ignore) return
        setError('')
        setWeather({
          key: city.name + '-' + unit,
          temp: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          condition: codes[data.current.weather_code] || 'Unknown',
        })
      })
      .catch(() => {
        if (ignore) return
        setError('Could not load the weather. Please try again.')
      })

    return () => {
      ignore = true
    }
  }, [city, unit])

  // still loading when there is no data for the current city and unit yet
  const loading = !error && (weather === null || weather.key !== city.name + '-' + unit)

  return { weather, loading, error }
}

export default useWeather
