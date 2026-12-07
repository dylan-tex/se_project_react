import avatar from '../assets/images/avatar.png';
import './Header.css';

export default function Header({ city, onAddClick }) {
  const currentDate = new Date().toLocaleString('default', {
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="header">
      <div className="header__left">
        <p className="header__logo">wtwr°</p>
        <p className="header__date">
          {currentDate}
          {city ? `, ${city}` : ''}
        </p>
      </div>
      <div className="header__right">
        <button className="header__add-button" type="button" onClick={onAddClick}>
          + Add clothes
        </button>
        <p className="header__name">Terrence Tegegne</p>
        <img className="header__avatar" src={avatar} alt="User avatar" />
      </div>
    </header>
  );
}
