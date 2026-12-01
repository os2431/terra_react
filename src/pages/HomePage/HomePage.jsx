import { useState } from 'react';
import { HeroSection } from '../../components/HeroSection/HeroSection';
import { StepsRow } from '../../components/StepsRow/StepsRow';
import { StepModal } from '../../components/StepModal/StepModal';
import { HOME_CONTENT } from '../../data/homeContent';
import './HomePage.css';

export function HomePage({ onDetailsClick }) {
  const [selectedStep, setSelectedStep] = useState(null);

  return (
    <div className="terra-home">
      <HeroSection content={HOME_CONTENT} onDetailsClick={onDetailsClick} />
      <StepsRow steps={HOME_CONTENT.steps} onSelectStep={setSelectedStep} />
      <StepModal step={selectedStep} onClose={() => setSelectedStep(null)} />
    </div>
  );
}
