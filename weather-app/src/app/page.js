'use client';

import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import styles from './page.module.css';

export default function Home() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Get user's location on component mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.log('Geolocation error:', error);
          // Fallback to New York if geolocation fails
          fetchWeather(40.7128, -74.006, 'New York');
        }
      );
    }
  }, []);

  const fetchWeather = async (latitude, longitude, location = null) => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams({
        latitude,
        longitude,
        ...(location && { location }),
      });

      const response = await fetch(`/api/weather?${query}`);

      if (!response.ok) {
        throw new Error('Failed to fetch weather');
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (lat, lon, location) => {
    fetchWeather(lat, lon, location);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>🌤️ Weather App</h1>
        <p>Check the weather for any city in the world</p>
      </header>

      <SearchBar onSearch={handleSearch} />

      <WeatherCard weather={weather} loading={loading} error={error} />
    </div>
  );
}
