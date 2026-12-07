import WeatherCard from '../WeatherCard/WeatherCard.jsx';
import ItemCard from '../ItemCard/ItemCard.jsx';
import './Main.css';

export default function Main({ weatherData, clothingItems, onCardClick }) {
  const temperatureF = weatherData.temperature.F;

  // Before the weather loads, show every item; afterward, only those for this weather.
  const visibleItems =
    temperatureF === null
      ? clothingItems
      : clothingItems.filter((item) => item.weather === weatherData.type);

  return (
    <main className="main">
      <WeatherCard
        temperatureF={temperatureF}
        condition={weatherData.condition}
        isDay={weatherData.isDay}
      />
      <p className="main__title">
        Today is {temperatureF === null ? '--' : temperatureF}° F / You may want
        to wear:
      </p>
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
