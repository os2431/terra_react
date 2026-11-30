import './StepsRow.css';

export function StepsRow({ steps }) {
  return (
    <section className="terra-steps" aria-label="Основные этапы">
      {steps.map((step) => (
        <article key={step.number} className="terra-step-card">
          <span className="terra-step-card__number">{step.number}</span>
          <h2 className="terra-step-card__title">{step.title}</h2>
        </article>
      ))}
    </section>
  );
}
