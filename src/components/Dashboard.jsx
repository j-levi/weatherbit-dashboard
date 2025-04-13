import React, { useState, useEffect } from 'react'
import SearchBar from './SearchBar'
import Filters from './Filters'
import Card from './Card'
import { Link } from 'react-router-dom'

// Recharts imports
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts'

/**
 * Main dashboard. Fetches weather data for a set of cities,
 * displays stats and charts, search + filter, and toggles.
 */

// Define up to 20 city names here (or add your own)
const CITY_LIST = [
  'New York',
  'Los Angeles',
  'Chicago',
  'Houston',
  'Phoenix',
  'Philadelphia',
  'San Antonio',
  'San Diego',
  'Dallas',
  'San Jose',
  'Detroit',
  'Jacksonville',
  'Indianapolis',
  'San Francisco',
  'Columbus',
  'Fort Worth',
  'Charlotte',
  'Seattle',
  'Denver',
  'El Paso',
]

const Dashboard = () => {
  const [citiesData, setCitiesData] = useState([])
  const [filteredCities, setFilteredCities] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterLetter, setFilterLetter] = useState('')

  // Toggle states for visualizations
  const [showBarChart, setShowBarChart] = useState(true)
  const [showPieChart, setShowPieChart] = useState(true)

  // Weatherbit key from environment variables
  const apiKey = import.meta.env.VITE_WEATHERBIT_API_KEY

  useEffect(() => {
    const fetchAllCities = async () => {
      setLoading(true)
      try {
        // Fetch each city in parallel using Promise.all
        const promises = CITY_LIST.map(async (cityName, index) => {
          const url = `https://api.weatherbit.io/v2.0/current?city=${encodeURIComponent(cityName)}&key=${apiKey}`
          const res = await fetch(url)
          if (!res.ok) {
            let details = ''
            try {
              const errorJson = await res.json()
              details = JSON.stringify(errorJson)
            } catch (jsonErr) {}
            throw new Error(`Weatherbit API error: ${res.status} - ${details}`)
          }

          const data = await res.json()
          if (!data?.data?.[0]) {
            throw new Error(`City not found: ${cityName}`)
          }
          const cityInfo = data.data[0]
          return {
            id: index, // Using the array index as ID
            name: cityInfo.city_name,
            country: cityInfo.country_code,
            temp: cityInfo.temp,
            humidity: cityInfo.rh,
            description: cityInfo.weather?.description || '',
            iconUrl: cityInfo.weather?.icon
              ? `https://www.weatherbit.io/static/img/icons/${cityInfo.weather.icon}.png`
              : '',
          }
        })

        const results = await Promise.all(promises)
        setCitiesData(results)
        setFilteredCities(results)
      } catch (err) {
        console.error('Fetch error:', err)
        setError(
          'Failed to fetch data from Weatherbit. Check your internet connection, ensure your API key is valid, and see console for details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchAllCities()
    // Run once on mount (empty dependency array).
  }, [apiKey])

  // Filter cities based on search query and selected filter letter
  useEffect(() => {
    let filtered = citiesData

    if (searchQuery) {
      filtered = filtered.filter(city =>
        city.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (filterLetter) {
      filtered = filtered.filter(city =>
        city.name.toUpperCase().startsWith(filterLetter)
      )
    }

    setFilteredCities(filtered)
  }, [searchQuery, filterLetter, citiesData])

  // Compute summary statistics
  const totalCities = citiesData.length
  const totalTemp = citiesData.reduce((acc, city) => acc + (city.temp || 0), 0)
  const avgTemp = totalCities ? (totalTemp / totalCities).toFixed(2) : 0
  const totalHumidity = citiesData.reduce((acc, city) => acc + (city.humidity || 0), 0)
  const avgHumidity = totalCities ? (totalHumidity / totalCities).toFixed(2) : 0

  // Prepare chart data, limiting to the first 10 cities for readability
  const chartData = citiesData.slice(0, 10).map(city => ({
    name: city.name,
    temp: city.temp,
    humidity: city.humidity,
  }))

  // Colors for the Pie chart
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8854d0', '#fa8231', '#f7b731', '#3867d6', '#eb3b5a', '#2bcbba']

  return (
    <div className="dashboard">
      {/* New descriptive section (Data Insights) */}
      <div className="data-insights">
        <h2>Data Insights</h2>
        <p>
          This dashboard displays weather data for various major US cities. 
          The charts below compare temperature and humidity. Use the search bar 
          or the letter filter to narrow down the list.  
        </p>
      </div>

      {/* Stats Summary */}
      <div className="stats">
        <div className="stat">
          <h3>Total Cities</h3>
          <p>{totalCities}</p>
        </div>
        <div className="stat">
          <h3>Average Temperature (°C)</h3>
          <p>{avgTemp}</p>
        </div>
        <div className="stat">
          <h3>Average Humidity (%)</h3>
          <p>{avgHumidity}</p>
        </div>
      </div>

      {/* Controls: Search and Filters */}
      <div className="controls">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <Filters filterLetter={filterLetter} setFilterLetter={setFilterLetter} />
      </div>

      {/* Visualization toggles */}
      <div className="viz-toggles">
        <button onClick={() => setShowBarChart(!showBarChart)}>
          {showBarChart ? 'Hide Bar Chart' : 'Show Bar Chart'}
        </button>
        <button onClick={() => setShowPieChart(!showPieChart)}>
          {showPieChart ? 'Hide Pie Chart' : 'Show Pie Chart'}
        </button>
      </div>

      {/* Charts Section */}
      {(showBarChart || showPieChart) && (
        <div className="charts">
          <h2>Data Visualizations</h2>
          {showBarChart && (
            <div className="chart bar-chart">
              <BarChart width={600} height={300} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="temp" fill="#8884d8" name="Temp (°C)" />
                <Bar dataKey="humidity" fill="#82ca9d" name="Humidity (%)" />
              </BarChart>
              <p className="chart-annotation">
                The bar chart compares temperature and humidity among the first 10 cities.
              </p>
            </div>
          )}
          {showPieChart && (
            <div className="chart pie-chart">
              <PieChart width={400} height={300}>
                <Pie
                  data={chartData}
                  dataKey="temp"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
              <p className="chart-annotation">
                The pie chart displays the distribution of temperatures for these cities.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Loading/Error states */}
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {/* List of filtered cities */}
      <div className="card-list">
        {filteredCities.map(city => (
          <Link
            key={city.id}
            to={`/city/${encodeURIComponent(city.name)}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <Card cityData={city} />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
