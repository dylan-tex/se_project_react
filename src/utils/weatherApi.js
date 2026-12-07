import { API_KEY, COORDINATES, WEATHER_URL } from './constants.js';

export function getWeatherCondition(temperatureF) {
  if (temperatureF >= 86) return 'hot';
  if (temperatureF >= 66) return 'warm';
  return 'cold';
}

export function filterWeatherData(data) {
  const temperatureF = Math.round(data.main.temp);
  return {
    temperature: { F: temperatureF },
    city: data.name,
    type: getWeatherCondition(temperatureF),
  };
}

export function getWeather() {
  const url = `${WEATHER_URL}?lat=${COORDINATES.latitude}&lon=${COORDINATES.longitude}&units=imperial&appid=${API_KEY}`;
  return fetch(url)
    .then((res) => {
      if (!res.ok) {
        return Promise.reject(`Weather request failed: ${res.status}`);
      }
      return res.json();
    })
    .then(filterWeatherData);
}
