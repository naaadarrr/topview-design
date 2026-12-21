import React from 'react';
import { Language } from '../translations';
import SiteBrandLockup from '../components/SiteBrandLockup';
import SiteThemeToggle from '../components/SiteThemeToggle';
import { prefetchComponentsPage, prefetchWorkingWithAi } from '../lib/prefetchPages';
import '../registry/button.css';
import './home.css';

type HomeProps = {
  language: Language;
  onHome: () => void;
};

const Home: React.FC<HomeProps> = ({ language, onHome }) => (
  <div className="home-page" data-light-ready="">
    <header className="home-topbar">
      <SiteBrandLockup brandLine="topview" onClick={onHome} />
      <SiteThemeToggle language={language} />
    </header>

    <div className="home-hero">
      <div className="home-copy">
        <h1 className="home-title font-sans">
          Design system
          <br />
          behind Topview
        </h1>
        <p className="home-subtitle">
          Live specs, tokens, and components for designers, engineers, and coding agents
        </p>
      </div>

      <div className="home-actions">
        <div className="home-ctas">
          <a
            className="home-cta product-cta cta-white"
            href="#working-with-ai"
            onMouseEnter={prefetchWorkingWithAi}
            onFocus={prefetchWorkingWithAi}
          >
            Get started
          </a>
          <a
            className="home-cta product-button cancel-board"
            href="#components-controls"
            onMouseEnter={prefetchComponentsPage}
            onFocus={prefetchComponentsPage}
          >
            Browse components
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default Home;
