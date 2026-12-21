import { useEffect } from 'react';
import './ModalWithForm.css';

export default function ModalWithForm({
  title,
  name,
  buttonText,
  isOpen,
  onClose,
  onSubmit,
  children,
  isDisabled,
}) {
  // Close on Escape while the modal is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    function handleEscape(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal modal_type_${name} ${isOpen ? 'modal_is-opened' : ''}`}
      onMouseDown={(event) => {
        // Close when the dark overlay itself is clicked, not the form.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal__container">
        <button
          className="modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close form"
        >
          ×
        </button>
        <h2 className="modal__title">{title}</h2>
        <form className="modal__form" onSubmit={onSubmit}>
          {children}
          <button className="modal__submit" type="submit" disabled={isDisabled}>
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}
