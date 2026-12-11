import React from 'react';
import { Language, translations } from '../translations';
import './start.css';

const Start: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overview;

  return (
    <div className="overview">
      <header className="overview-head">
        <h1 className="overview-title">{t.title}</h1>
        <p className="overview-line text-white/70">{t.line}</p>
      </header>

      <div className="overview-cards">
        <a className="overview-card" href="#logo">
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.brand}</h2>
            <p>{t.brandBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#colors">
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.foundations}</h2>
            <p>{t.foundationsBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#components-controls">
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.components}</h2>
            <p>{t.componentsBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#working-with-ai">
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.ai}</h2>
            <p>{t.aiBody}</p>
          </div>
        </a>
      </div>
    </div>
  );
};

export default Start;
