import { useContext } from 'react';
import CurrentTemperatureUnitContext from '../../contexts/CurrentTemperatureUnitContext.js';
import WeatherCard from '../WeatherCard/WeatherCard.jsx';
import ItemCard from '../ItemCard/ItemCard.jsx';
import './Main.css';

export default function Main({ weatherData, clothingItems, onCardClick }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);
  const temperature = weatherData.temperature[currentTemperatureUnit];

  // Weather filtering is independent of the selected display unit.
  const visibleItems =
    weatherData.temperature.F === null
      ? clothingItems
      : clothingItems.filter(
          (item) => item.weather.toLowerCase() === weatherData.type,
        );

  return (
    <main className="main">
      <WeatherCard weatherData={weatherData} />
      <h1 className="main__title">
        Today is {temperature === null ? '--' : temperature}°
        {currentTemperatureUnit} / You may want to wear:
      </h1>
      <ul className="main__cards">
        {visibleItems.map((card) => (
          <li key={card._id}>
            <ItemCard card={card} onCardClick={onCardClick} />
          </li>
        ))}
      </ul>
    </main>
  );
}
