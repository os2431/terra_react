import './HeroSection.css';

export function HeroSection({ content, onDetailsClick }) {
  return (
    <section className="terra-hero" aria-label="Главный экран">
      <p className="terra-hero__eyebrow">{content.eyebrow}</p>

      <div className="terra-hero__grid">
        <div className="terra-feature-card">
          <span className="terra-feature-card__number">
            {content.featureCard.number}
          </span>
          <span className="terra-feature-card__label">
            {content.featureCard.label}
          </span>
        </div>

        <div className="terra-hero__content">
          <h1 className="terra-hero__title">
            {content.hero.titleLine1}
            <br />
            {content.hero.titleLine2}
          </h1>

          <p className="terra-hero__description">{content.hero.description}</p>

          <div className="terra-hero__actions">
            <button
              type="button"
              className="terra-hero__cta"
              onClick={onDetailsClick}
            >
              {content.hero.ctaLabel}
            </button>

            <div className="terra-swatch-group" aria-hidden="true">
              <div className="terra-swatch-card">
                <span className="terra-swatch-circle terra-swatch-circle--ochre" />
              </div>
              <div className="terra-swatch-card">
                <span className="terra-swatch-circle terra-swatch-circle--olive" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
