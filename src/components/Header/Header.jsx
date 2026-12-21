import { useState } from 'react';
import { Link } from 'react-router-dom';
import ToggleSwitch from '../ToggleSwitch/ToggleSwitch.jsx';
import avatar from '../../assets/images/avatar.png';
import './Header.css';

export default function Header({ city, onAddClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentDate = new Date().toLocaleString('default', {
    month: 'long',
    day: 'numeric',
  });

  function handleAddClick() {
    setIsMenuOpen(false);
    onAddClick();
  }

  function handleNavigation() {
    setIsMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="header__left">
        <Link
          className="header__logo"
          to="/"
          onClick={handleNavigation}
          aria-label="WTWR home"
        >
          wtwr°
        </Link>
        <p className="header__date">
          {currentDate}
          {city ? `, ${city}` : ''}
        </p>
      </div>

      <div className="header__right">
        <ToggleSwitch />
        <button
          className="header__add-button"
          type="button"
          onClick={handleAddClick}
        >
          + Add clothes
        </button>
        <Link className="header__user" to="/profile">
          <p className="header__name">Terrence Tegegne</p>
          <img className="header__avatar" src={avatar} alt="User avatar" />
        </Link>
      </div>

      <button
        className="header__menu-button"
        type="button"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? '×' : '☰'}
      </button>
      {isMenuOpen && (
        <div className="header__menu">
          <Link
            className="header__user"
            to="/profile"
            onClick={handleNavigation}
          >
            <p className="header__name">Terrence Tegegne</p>
            <img className="header__avatar" src={avatar} alt="User avatar" />
          </Link>
          <ToggleSwitch />
          <button
            className="header__add-button"
            type="button"
            onClick={handleAddClick}
          >
            + Add clothes
          </button>
        </div>
      )}
    </header>
  );
}
