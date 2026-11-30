import { NAV_ITEMS } from '../../data/navigation';
import './Header.css';

export function Header({ activeSection, onNavigate, onSelectClick }) {
  return (
    <header className="terra-header">
      <button
        type="button"
        className="terra-logo"
        onClick={() => onNavigate('home')}
        aria-label="TERRA — на главную"
      >
        TERRA
      </button>

      <nav className="terra-nav" aria-label="Основная навигация">
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              className={`terra-nav__link ${isActive ? 'terra-nav__link--active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        className="terra-header__cta"
        onClick={onSelectClick}
      >
        Выбрать
      </button>
    </header>
  );
}
