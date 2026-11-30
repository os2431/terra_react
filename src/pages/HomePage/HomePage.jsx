import { HeroSection } from '../../components/HeroSection/HeroSection';
import { StepsRow } from '../../components/StepsRow/StepsRow';
import { HOME_CONTENT } from '../../data/homeContent';
import './HomePage.css';

export function HomePage({ onDetailsClick }) {
  return (
    <div className="terra-home">
      <HeroSection content={HOME_CONTENT} onDetailsClick={onDetailsClick} />
      <StepsRow steps={HOME_CONTENT.steps} />
    </div>
  );
}
