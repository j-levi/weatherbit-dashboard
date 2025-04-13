import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

/**
 * Detail page for a single city. 
 * Fetches the weather data on mount for the cityName param.
 */
const CityDetail = () => {
  const { cityName } = useParams()

  const [cityData, setCityData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Weatherbit key from environment variables
  const apiKey = import.meta.env.VITE_WEATHERBIT_API_KEY

  useEffect(() => {
    const fetchCity = async () => {
      try {
        setLoading(true)

        // API docs: https://www.weatherbit.io/api/weather-current
        // Example endpoint for current weather by city name:
        //  GET https://api.weatherbit.io/v2.0/current?city={CITY_NAME}&key={API_KEY}
        const url = `https://api.weatherbit.io/v2.0/current?city=${encodeURIComponent(cityName)}&key=${apiKey}`

        const res = await fetch(url)
        if (!res.ok) {
          let details = ''
          try {
            const errorJson = await res.json()
            details = JSON.stringify(errorJson)
          } catch (jsonErr) {
            // leave details empty if JSON parsing fails
          }
          throw new Error(`Weatherbit API error: ${res.status} - ${details}`)
        }

        const data = await res.json()
        if (!data?.data?.[0]) {
          throw new Error('City not found')
        }

        const cityInfo = data.data[0]
        const detailData = {
          name: cityInfo.city_name,
          country: cityInfo.country_code,
          temp: cityInfo.temp,
          humidity: cityInfo.rh,
          windSpeed: cityInfo.wind_spd,
          clouds: cityInfo.clouds,
          description: cityInfo.weather?.description || '',
          iconUrl: cityInfo.weather?.icon
            ? `https://www.weatherbit.io/static/img/icons/${cityInfo.weather.icon}.png`
            : '',
        }

        setCityData(detailData)
      } catch (err) {
        console.error(err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCity()
  }, [cityName, apiKey])

  if (loading) return <p>Loading city details...</p>
  if (error) return <p className="error">{error}</p>
  if (!cityData) return null

  const {
    name,
    country,
    temp,
    humidity,
    windSpeed,
    clouds,
    description,
    iconUrl,
  } = cityData

  return (
    <div className="character-detail">
      <Link to="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
        ← Back to Dashboard
      </Link>
      <h2>{name} ({country})</h2>
      {iconUrl && (
        <img src={iconUrl} alt={description || 'Weather icon'} style={{ width: '100px' }} />
      )}
      <p>{description ? description : 'No description available.'}</p>
      <p><strong>Temperature:</strong> {temp} °C</p>
      <p><strong>Humidity:</strong> {humidity} %</p>
      <p><strong>Wind Speed:</strong> {windSpeed} m/s</p>
      <p><strong>Cloud Coverage:</strong> {clouds} %</p>
    </div>
  )
}

export default CityDetail
