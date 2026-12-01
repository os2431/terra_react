import './StepsRow.css';

export function StepsRow({ steps, onSelectStep }) {
  return (
    <section className="terra-steps" aria-label="Основные этапы">
      {steps.map((step) => (
        <button
          key={step.number}
          type="button"
          className="terra-step-card"
          onClick={() => onSelectStep(step)}
          aria-label={`${step.number} ${step.title} — подробнее`}
        >
          <span className="terra-step-card__number">{step.number}</span>
          <span className="terra-step-card__title">{step.title}</span>
        </button>
      ))}
    </section>
  );
}
