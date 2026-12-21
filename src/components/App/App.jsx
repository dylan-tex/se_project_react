import { useCallback, useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from '../Header/Header.jsx';
import Main from '../Main/Main.jsx';
import Footer from '../Footer/Footer.jsx';
import Profile from '../Profile/Profile.jsx';
import AddItemModal from '../AddItemModal/AddItemModal.jsx';
import ItemModal from '../ItemModal/ItemModal.jsx';
import DeleteConfirmationModal from '../DeleteConfirmationModal/DeleteConfirmationModal.jsx';
import CurrentTemperatureUnitContext from '../../contexts/CurrentTemperatureUnitContext.js';
import { getWeather } from '../../utils/weatherApi.js';
import { getItems, addItem, deleteItem } from '../../utils/api.js';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState({
    temperature: { F: null, C: null },
    city: '',
    type: 'warm',
    condition: 'sunny',
    isDay: true,
  });
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState('F');
  const [clothingItems, setClothingItems] = useState([]);
  const [activeModal, setActiveModal] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardToDelete, setCardToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [modalError, setModalError] = useState('');
  const [itemsError, setItemsError] = useState('');

  useEffect(() => {
    getWeather()
      .then(setWeatherData)
      .catch((error) => console.error(error));

    getItems()
      .then((items) => setClothingItems(items))
      .catch((error) => {
        console.error(error);
        setItemsError(
          'Unable to load clothing items. Make sure the mock server is running on port 3001.',
        );
      });
  }, []);

  const handleCloseModal = useCallback(() => {
    if (isSaving || isDeleting) return;
    setActiveModal('');
    setModalError('');
    setSelectedCard(null);
    setCardToDelete(null);
  }, [isSaving, isDeleting]);

  function handleToggleSwitchChange() {
    setCurrentTemperatureUnit((unit) => (unit === 'F' ? 'C' : 'F'));
  }

  function handleOpenAddModal() {
    setModalError('');
    setActiveModal('add-garment');
  }

  function handleCardClick(card) {
    setSelectedCard(card);
    setActiveModal('preview');
  }

  function openConfirmationModal(card) {
    setCardToDelete(card);
    setModalError('');
    setActiveModal('delete');
  }

  function handleCancelDelete() {
    if (isDeleting) return;
    setActiveModal('preview');
    setCardToDelete(null);
    setModalError('');
  }

  function handleAddItemSubmit(values, resetForm) {
    setIsSaving(true);
    setModalError('');

    addItem(values)
      .then((item) => {
        setClothingItems((items) => [item, ...items]);
        setItemsError('');
        resetForm();
        setActiveModal('');
      })
      .catch((error) => {
        console.error(error);
        setModalError('Could not add the garment. Please try again.');
      })
      .finally(() => setIsSaving(false));
  }

  function handleCardDelete() {
    if (!cardToDelete || isDeleting) return;
    setIsDeleting(true);
    setModalError('');

    deleteItem(cardToDelete._id)
      .then(() => {
        setClothingItems((items) =>
          items.filter((item) => item._id !== cardToDelete._id),
        );
        setActiveModal('');
        setSelectedCard(null);
        setCardToDelete(null);
      })
      .catch((error) => {
        console.error(error);
        setModalError('Could not delete the garment. Please try again.');
      })
      .finally(() => setIsDeleting(false));
  }

  return (
    <div className="page">
      <CurrentTemperatureUnitContext.Provider
        value={{ currentTemperatureUnit, handleToggleSwitchChange }}
      >
        <Header city={weatherData.city} onAddClick={handleOpenAddModal} />
        {itemsError && (
          <p className="page__error" role="alert">
            {itemsError}
          </p>
        )}
        <Routes>
          <Route
            path="/"
            element={
              <Main
                weatherData={weatherData}
                clothingItems={clothingItems}
                onCardClick={handleCardClick}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <Profile
                clothingItems={clothingItems}
                onCardClick={handleCardClick}
                onAddClick={handleOpenAddModal}
              />
            }
          />
        </Routes>
        <Footer />

        <AddItemModal
          isOpen={activeModal === 'add-garment'}
          onAddItem={handleAddItemSubmit}
          onCloseModal={handleCloseModal}
          isSaving={isSaving}
          error={modalError}
        />
        <ItemModal
          isOpen={activeModal === 'preview'}
          card={selectedCard}
          onClose={handleCloseModal}
          onDelete={openConfirmationModal}
        />
        <DeleteConfirmationModal
          isOpen={activeModal === 'delete'}
          onClose={handleCancelDelete}
          onConfirm={handleCardDelete}
          isDeleting={isDeleting}
          error={modalError}
        />
      </CurrentTemperatureUnitContext.Provider>
    </div>
  );
}

export default App;
