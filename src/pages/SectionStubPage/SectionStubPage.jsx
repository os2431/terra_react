import './SectionStubPage.css';

export function SectionStubPage({ section, onBackHome }) {
  const { eyebrow, title, description, cards } = section.stub;

  return (
    <section className="terra-stub" aria-label={title}>
      <p className="terra-stub__eyebrow">{eyebrow}</p>

      <div className="terra-stub__banner">
        <div>
          <h1 className="terra-stub__title">{title}</h1>
          <p className="terra-stub__description">{description}</p>
        </div>

        <button
          type="button"
          className="terra-stub__back"
          onClick={onBackHome}
        >
          На главную
        </button>
      </div>

      <div className="terra-stub__grid">
        {cards.map((card) => (
          <article key={card.number} className="terra-stub__card">
            <span className="terra-stub__card-number">{card.number}</span>
            <h2 className="terra-stub__card-title">{card.title}</h2>
            <p className="terra-stub__card-note">{card.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
