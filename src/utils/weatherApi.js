import { API_KEY, COORDINATES, WEATHER_URL } from './constants.js';

export function getWeatherCondition(temperatureF) {
  if (temperatureF >= 86) return 'hot';
  if (temperatureF >= 66) return 'warm';
  return 'cold';
}

// Maps OpenWeather's main weather group to the backgrounds in the design.
export function getSkyCondition(main) {
  switch (main) {
    case 'Clear':
      return 'sunny';
    case 'Clouds':
      return 'cloudy';
    case 'Rain':
    case 'Drizzle':
      return 'rain';
    case 'Thunderstorm':
      return 'storm';
    case 'Snow':
      return 'snow';
    case 'Mist':
    case 'Fog':
    case 'Haze':
    case 'Smoke':
    case 'Dust':
    case 'Sand':
    case 'Ash':
    case 'Squall':
    case 'Tornado':
      return 'fog';
    default:
      return 'cloudy';
  }
}

export function filterWeatherData(data) {
  const temperatureF = Math.round(data.main.temp);
  const isDay = data.dt > data.sys.sunrise && data.dt < data.sys.sunset;
  return {
    temperature: {
      F: temperatureF,
      C: Math.round(((data.main.temp - 32) * 5) / 9),
    },
    city: data.name,
    type: getWeatherCondition(temperatureF),
    condition: getSkyCondition(data.weather[0].main),
    isDay,
  };
}

export function getWeather() {
  const url = `${WEATHER_URL}?lat=${COORDINATES.latitude}&lon=${COORDINATES.longitude}&units=imperial&appid=${API_KEY}`;
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        return Promise.reject(`Weather request failed: ${response.status}`);
      }
      return response.json();
    })
    .then(filterWeatherData);
}
