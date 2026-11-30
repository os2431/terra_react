import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/HomePage/HomePage';
import { SectionStubPage } from './pages/SectionStubPage/SectionStubPage';
import { NAV_ITEMS } from './data/navigation';
import { HOME_CONTENT } from './data/homeContent';
import './App.css';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState('home');

  const currentSection = NAV_ITEMS.find((item) => item.id === activeSectionId);

  return (
    <div className="terra-page">
      <div className="terra-container">
        <Header
          activeSection={activeSectionId}
          onNavigate={setActiveSectionId}
          onSelectClick={() => setActiveSectionId('routes')}
        />

        <main className="terra-main">
          {activeSectionId === 'home' ? (
            <HomePage onDetailsClick={() => setActiveSectionId('guide')} />
          ) : (
            <SectionStubPage
              section={currentSection}
              onBackHome={() => setActiveSectionId('home')}
            />
          )}
        </main>

        <Footer variantLabel={HOME_CONTENT.variantLabel} />
      </div>
    </div>
  );
}
