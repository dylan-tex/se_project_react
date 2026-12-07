// The API key lives in .env as VITE_OPENWEATHER_API_KEY (git-ignored).
export const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Coordinates for the location shown in the header (New York, per the design).
export const COORDINATES = {
  latitude: 40.7128,
  longitude: -74.006,
};
