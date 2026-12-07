import { useState } from 'react';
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

  return (
    <header className="header">
      <div className="header__left">
        <p className="header__logo">wtwr°</p>
        <p className="header__date">
          {currentDate}
          {city ? `, ${city}` : ''}
        </p>
      </div>

      {/* Desktop: all controls visible in a row */}
      <div className="header__right">
        <button
          className="header__add-button"
          type="button"
          onClick={handleAddClick}
        >
          + Add clothes
        </button>
        <p className="header__name">Terrence Tegegne</p>
        <img className="header__avatar" src={avatar} alt="User avatar" />
      </div>

      {/* Mobile: the same controls live in a menu behind this button */}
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
          <button
            className="header__add-button"
            type="button"
            onClick={handleAddClick}
          >
            + Add clothes
          </button>
          <div className="header__user">
            <p className="header__name">Terrence Tegegne</p>
            <img className="header__avatar" src={avatar} alt="User avatar" />
          </div>
        </div>
      )}
    </header>
  );
}
