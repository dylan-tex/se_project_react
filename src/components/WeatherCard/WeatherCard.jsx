import { useContext } from 'react';
import CurrentTemperatureUnitContext from '../../contexts/CurrentTemperatureUnitContext.js';
import weatherBar from '../../assets/images/weather-bar.svg';
import './WeatherCard.css';

export default function WeatherCard({ weatherData }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);
  const temperature = weatherData.temperature[currentTemperatureUnit];
  const timeOfDay = weatherData.isDay ? 'day' : 'night';

  return (
    <section
      className={`weather-card weather-card_${weatherData.condition}_${timeOfDay}`}
    >
      <img className="weather-card__art" src={weatherBar} alt="" />
      <p className="weather-card__temp">
        {temperature === null ? '--' : temperature}°{currentTemperatureUnit}
      </p>
    </section>
  );
}
