import { useEffect } from 'react';
import './StepModal.css';

export function StepModal({ step, onClose }) {
  useEffect(() => {
    if (!step) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step, onClose]);

  if (!step) return null;

  return (
    <div
      className="terra-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="terra-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="terra-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="terra-modal__header">
          <span className="terra-modal__number">{step.number}</span>
          <button
            type="button"
            className="terra-modal__close"
            onClick={onClose}
            aria-label="Закрыть окно"
          >
            ✕
          </button>
        </div>

        <h2 id="terra-modal-title" className="terra-modal__title">
          {step.title}
        </h2>

        <p className="terra-modal__description">{step.description}</p>

        <div className="terra-modal__footer">
          <button
            type="button"
            className="terra-modal__confirm"
            onClick={onClose}
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
