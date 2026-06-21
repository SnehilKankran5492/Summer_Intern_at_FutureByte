import styles from './WeatherCard.module.css';

const weatherIcons = {
  0: '☀️',
  1: '🌤️',
  2: '⛅',
  3: '☁️',
  45: '🌫️',
  48: '🌫️',
  51: '🌧️',
  53: '🌧️',
  55: '🌧️',
  61: '🌧️',
  63: '🌧️',
  65: '⛈️',
  71: '🌨️',
  73: '🌨️',
  75: '🌨️',
  77: '🌨️',
  80: '🌧️',
  81: '⛈️',
  82: '⛈️',
  85: '🌨️',
  86: '🌨️',
  95: '⛈️',
  96: '⛈️',
  99: '⛈️',
};

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Foggy',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Slight snow',
  73: 'Moderate snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with hail',
};

export default function WeatherCard({ weather, loading, error }) {
  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.loading}>Loading weather...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.card}>
        <div className={styles.error}>{error}</div>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  const { current, daily, location, timezone } = weather;
  const weatherCode = current.weather_code;
  const icon = weatherIcons[weatherCode] || '🌤️';
  const description = weatherDescriptions[weatherCode] || 'Unknown';

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2>{location}</h2>
        <p className={styles.timezone}>{timezone}</p>
      </div>

      <div className={styles.currentWeather}>
        <div className={styles.iconSection}>
          <div className={styles.icon}>{icon}</div>
          <div className={styles.temperature}>
            {Math.round(current.temperature_2m)}°C
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.description}>{description}</div>
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Feels like</span>
              <span className={styles.value}>{Math.round(current.apparent_temperature)}°C</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Humidity</span>
              <span className={styles.value}>{current.relative_humidity_2m}%</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Wind Speed</span>
              <span className={styles.value}>{Math.round(current.wind_speed_10m)} km/h</span>
            </div>
          </div>
        </div>
      </div>

      {daily && (
        <div className={styles.forecast}>
          <h3>7-Day Forecast</h3>
          <div className={styles.forecastItems}>
            {daily.time.slice(0, 7).map((date, index) => (
              <div key={date} className={styles.forecastItem}>
                <div className={styles.date}>{new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}</div>
                <div className={styles.forecastIcon}>{weatherIcons[daily.weather_code[index]] || '🌤️'}</div>
                <div className={styles.forecastTemp}>
                  <span className={styles.high}>{Math.round(daily.temperature_2m_max[index])}°</span>
                  <span className={styles.low}>{Math.round(daily.temperature_2m_min[index])}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
