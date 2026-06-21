'use client';

import { useState } from 'react';
import styles from './SearchBar.module.css';

const popularCities = [
  { name: 'New York', lat: 40.7128, lon: -74.006 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', lat: 48.8566, lon: 2.3522 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708 },
];

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');
  const [searching, setSearching] = useState(false);

  const searchCity = async (cityName) => {
    if (!cityName.trim()) return;

    setSearching(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cityName)}&limit=1`
      );

      if (!response.ok) throw new Error('Failed to search city');

      const data = await response.json();
      if (data.length > 0) {
        const { lat, lon, display_name } = data[0];
        onSearch(lat, lon, display_name);
        setInput('');
      } else {
        alert('City not found');
      }
    } catch (error) {
      alert('Error searching for city: ' + error.message);
    } finally {
      setSearching(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchCity(input);
  };

  const handleQuickSearch = (city) => {
    searchCity(city.name);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Search for a city..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
          disabled={searching}
        />
        <button type="submit" className={styles.button} disabled={searching}>
          {searching ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className={styles.quickSearch}>
        <p>Popular Cities:</p>
        <div className={styles.cityButtons}>
          {popularCities.map((city) => (
            <button
              key={city.name}
              onClick={() => handleQuickSearch(city)}
              className={styles.cityButton}
              disabled={searching}
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
