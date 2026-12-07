import weatherBar from '../../assets/images/weather-bar.svg';
import './WeatherCard.css';

export default function WeatherCard({ temperatureF, condition, isDay }) {
  const timeOfDay = isDay ? 'day' : 'night';
  return (
    <section className={`weather-card weather-card_${condition}_${timeOfDay}`}>
      <img className="weather-card__art" src={weatherBar} alt="" />
      <p className="weather-card__temp">
        {temperatureF === null ? '--' : temperatureF}°F
      </p>
    </section>
  );
}
