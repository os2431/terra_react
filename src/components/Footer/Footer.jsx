import './Footer.css';

export function Footer({ variantLabel }) {
  return (
    <footer className="terra-footer">
      <span className="terra-footer__label">{variantLabel}</span>
    </footer>
  );
}
