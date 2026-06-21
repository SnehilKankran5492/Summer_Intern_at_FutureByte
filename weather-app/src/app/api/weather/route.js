export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const latitude = searchParams.get('latitude');
  const longitude = searchParams.get('longitude');
  const location = searchParams.get('location');

  try {
    let lat, lon, locationName;

    if (latitude && longitude) {
      lat = latitude;
      lon = longitude;
      locationName = location || `${latitude}, ${longitude}`;
    } else {
      return new Response(
        JSON.stringify({ error: 'Latitude and longitude are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Fetch weather data from Open-Meteo API (free, no API key required)
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    );

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const weatherData = await weatherResponse.json();

    // Fetch reverse geocoding to get city name if not provided
    let cityName = locationName;
    if (!location) {
      try {
        const geoResponse = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );
        if (geoResponse.ok) {
          const geoData = await geoResponse.json();
          cityName = geoData.address?.city || geoData.address?.town || locationName;
        }
      } catch (e) {
        console.error('Geocoding error:', e);
      }
    }

    return new Response(
      JSON.stringify({
        location: cityName,
        current: weatherData.current,
        daily: weatherData.daily,
        timezone: weatherData.timezone,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
