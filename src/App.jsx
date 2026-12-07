import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';
import ModalWithForm from './components/ModalWithForm.jsx';
import ItemModal from './components/ItemModal.jsx';
import { getWeather } from './utils/weatherApi.js';
import defaultClothingItems from './utils/clothingItems.js';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState({
    temperature: { F: null },
    city: '',
    type: 'warm',
    condition: 'sunny',
    isDay: true,
  });
  const [clothingItems, setClothingItems] = useState(defaultClothingItems);
  const [activeModal, setActiveModal] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);

  // Add-clothes form state
  const [newName, setNewName] = useState('');
  const [newLink, setNewLink] = useState('');
  const [newWeather, setNewWeather] = useState('warm');

  useEffect(() => {
    getWeather()
      .then(setWeatherData)
      .catch((err) => console.error(err));
  }, []);

  const handleCloseModal = useCallback(() => setActiveModal(''), []);

  function handleOpenAddModal() {
    setActiveModal('add-garment');
  }

  function handleCardClick(card) {
    setSelectedCard(card);
    setActiveModal('preview');
  }

  function handleAddItemSubmit(evt) {
    evt.preventDefault();
    const newItem = {
      _id: Date.now(),
      name: newName,
      link: newLink,
      weather: newWeather,
    };
    setClothingItems([newItem, ...clothingItems]);
    setNewName('');
    setNewLink('');
    setNewWeather('warm');
    handleCloseModal();
  }

  return (
    <div className="page">
      <Header city={weatherData.city} onAddClick={handleOpenAddModal} />
      <Main
        weatherData={weatherData}
        clothingItems={clothingItems}
        onCardClick={handleCardClick}
      />
      <Footer />

      <ModalWithForm
        title="New garment"
        name="add-garment"
        buttonText="Add garment"
        isOpen={activeModal === 'add-garment'}
        onClose={handleCloseModal}
        onSubmit={handleAddItemSubmit}
      >
        <label className="modal__label">
          Name
          <input
            className="modal__input"
            type="text"
            placeholder="Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
        </label>
        <label className="modal__label">
          Image link
          <input
            className="modal__input"
            type="url"
            placeholder="Paste a link to the picture"
            value={newLink}
            onChange={(e) => setNewLink(e.target.value)}
            required
          />
        </label>
        <fieldset className="modal__label">
          <legend>Weather type</legend>
          {['hot', 'warm', 'cold'].map((type) => (
            <label key={type}>
              <input
                type="radio"
                name="weather"
                value={type}
                checked={newWeather === type}
                onChange={() => setNewWeather(type)}
              />{' '}
              {type}
            </label>
          ))}
        </fieldset>
      </ModalWithForm>

      <ItemModal
        isOpen={activeModal === 'preview'}
        card={selectedCard}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
