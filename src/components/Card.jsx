import React from 'react'

/**
 * Card for displaying summary of a single city's weather data.
 * Props:
 *  - cityData: { id, name, temp, humidity, description, iconUrl, ... }
 */
const Card = ({ cityData }) => {
  const {
    name,
    description,
    temp,
    humidity,
    iconUrl,
  } = cityData

  return (
    <div className="card">
      {iconUrl && (
        <img src={iconUrl} alt={description || 'Weather icon'} className="card-image" />
      )}
      <div className="card-content">
        <h3>{name}</h3>
        {description ? <p>{description}</p> : <p>No description available.</p>}
        <p><strong>Temperature:</strong> {temp} °C</p>
        <p><strong>Humidity:</strong> {humidity} %</p>
      </div>
    </div>
  )
}

export default Card
