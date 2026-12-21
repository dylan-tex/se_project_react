import { useEffect } from 'react';
import './DeleteConfirmationModal.css';

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
  error,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal modal_type_delete ${isOpen ? 'modal_is-opened' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="delete-confirmation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-confirmation-title"
      >
        <button
          className="modal__close"
          type="button"
          aria-label="Close confirmation"
          onClick={onClose}
          disabled={isDeleting}
        >
          ×
        </button>
        <h2
          className="delete-confirmation-modal__title"
          id="delete-confirmation-title"
        >
          Are you sure you want to delete this item?
          <br />
          This action is irreversible.
        </h2>
        {error && (
          <p className="modal__error" role="alert">
            {error}
          </p>
        )}
        <button
          className="delete-confirmation-modal__confirm"
          type="button"
          onClick={onConfirm}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting…' : 'Yes, delete item'}
        </button>
        <button
          className="delete-confirmation-modal__cancel"
          type="button"
          onClick={onClose}
          disabled={isDeleting}
        >
          Cancel
        </button>
      </section>
    </div>
  );
}
