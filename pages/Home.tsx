import React from 'react';
import { Language } from '../translations';
import SiteBrandLockup from '../components/SiteBrandLockup';
import SiteSearch from '../components/SiteSearch';
import SiteThemeToggle from '../components/SiteThemeToggle';
import { prefetchComponentsPage, prefetchWorkingWithAi } from '../lib/prefetchPages';
import '../registry/button.css';
import './home.css';

type HomeProps = {
  language: Language;
  onHome: () => void;
  onNavigate: (id: string, subId?: string) => void;
};

const Home: React.FC<HomeProps> = ({ language, onHome, onNavigate }) => (
  <div className="home-page" data-light-ready="">
    <div className="site-shell-header home-topbar">
      <header className="site-header h-[80px] w-full flex items-center justify-between gap-3 px-5 md:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <SiteBrandLockup brandLine="topview" onClick={onHome} />
        </div>
        <div className="justify-self-end flex items-center gap-3 min-w-0">
          <SiteSearch language={language} onNavigate={onNavigate} />
          <SiteThemeToggle language={language} />
        </div>
      </header>
    </div>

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
