import React from 'react';
import { TOPVIEW_PURPLE_SCALE } from '../constants';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './Components/controls-specimens.css';
import './start.css';

const AI_LINES = ['Prompt', 'design.md', 'llms.txt', 'MCP'] as const;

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
          <div className="overview-specimen" aria-hidden="true">
            <img
              className="overview-brand-mark"
              src="/logo/Topview_Logo_New_RGB/SVG/Horizontal_White.svg"
              alt=""
            />
          </div>
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.brand}</h2>
            <p>{t.brandBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#colors">
          <div className="overview-specimen" aria-hidden="true">
            <span className="overview-scale">
              {TOPVIEW_PURPLE_SCALE.map((swatch) => (
                <span key={swatch.hex} style={{ backgroundColor: swatch.hex }} />
              ))}
            </span>
          </div>
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.foundations}</h2>
            <p>{t.foundationsBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#components-controls">
          <div className="overview-specimen buttonInventory controlsSpecimens" aria-hidden="true">
            <span className="overview-controls">
              <span className="product-cta cta-primary">Button</span>
              <span className="login-input">Email</span>
            </span>
          </div>
          <div className="overview-card-copy">
            <h2 className="site-h3">{t.components}</h2>
            <p>{t.componentsBody}</p>
          </div>
        </a>
        <a className="overview-card" href="#working-with-ai">
          <div className="overview-specimen" aria-hidden="true">
            <span className="overview-ai-lines">
              {AI_LINES.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          </div>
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
