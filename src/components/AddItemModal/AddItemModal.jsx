import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx';
import { useForm } from '../../hooks/useForm.js';
import './AddItemModal.css';

const initialValues = { name: '', imageUrl: '', weather: '' };

export default function AddItemModal({
  isOpen,
  onAddItem,
  onCloseModal,
  isSaving,
  error,
}) {
  const { values, handleChange, resetForm } = useForm(initialValues);

  function handleSubmit(event) {
    event.preventDefault();
    onAddItem(
      { ...values, name: values.name.trim(), imageUrl: values.imageUrl.trim() },
      resetForm,
    );
  }

  return (
    <ModalWithForm
      title="New garment"
      name="add-garment"
      buttonText={isSaving ? 'Saving…' : 'Add garment'}
      isOpen={isOpen}
      onClose={onCloseModal}
      onSubmit={handleSubmit}
      isDisabled={
        isSaving ||
        !values.name.trim() ||
        !values.imageUrl.trim() ||
        !values.weather
      }
    >
      <label className="modal__label">
        Name
        <input
          className="modal__input"
          name="name"
          type="text"
          placeholder="Name"
          value={values.name}
          onChange={handleChange}
          required
        />
      </label>
      <label className="modal__label">
        Image link
        <input
          className="modal__input"
          name="imageUrl"
          type="url"
          placeholder="Paste a link to the picture"
          value={values.imageUrl}
          onChange={handleChange}
          required
        />
      </label>
      <fieldset className="add-item-modal__weather">
        <legend className="add-item-modal__legend">
          Select the weather type:
        </legend>
        {['hot', 'warm', 'cold'].map((type) => (
          <label className="add-item-modal__radio" key={type}>
            <input
              type="radio"
              name="weather"
              value={type}
              checked={values.weather === type}
              onChange={handleChange}
              required
            />
            {type[0].toUpperCase() + type.slice(1)}
          </label>
        ))}
      </fieldset>
      {error && (
        <p className="modal__error" role="alert">
          {error}
        </p>
      )}
    </ModalWithForm>
  );
}
