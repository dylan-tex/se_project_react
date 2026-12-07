import { useEffect } from 'react';
import './ItemModal.css';

export default function ItemModal({ isOpen, card, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    function handleEscape(evt) {
      if (evt.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal modal_type_preview ${isOpen ? 'modal_is-opened' : ''}`}
      onMouseDown={(evt) => {
        if (evt.target === evt.currentTarget) onClose();
      }}
    >
      <figure className="item-modal__container">
        <button className="modal__close" type="button" onClick={onClose}>
          ×
        </button>
        {card && (
          <>
            <img className="item-modal__image" src={card.link} alt={card.name} />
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
