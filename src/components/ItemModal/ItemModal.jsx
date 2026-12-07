import { useEffect } from 'react';
import './ItemModal.css';

export default function ItemModal({ isOpen, card, onClose }) {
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
      className={`modal modal_type_preview ${isOpen ? 'modal_is-opened' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <figure className="item-modal__container">
        <button className="modal__close" type="button" onClick={onClose}>
          ×
        </button>
        {card && (
          <>
            <img
              className="item-modal__image"
              src={card.link}
              alt={card.name}
            />
            <figcaption className="item-modal__caption">
              <p className="item-modal__name">{card.name}</p>
              <p className="item-modal__weather">Weather: {card.weather}</p>
            </figcaption>
          </>
        )}
      </figure>
    </div>
  );
}
