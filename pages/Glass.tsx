import React from 'react';
import { Language, translations } from '../translations';
import GlassSpecimens from './Components/Glass';
import './Components/button-inventory.css';

const Glass: React.FC<{ language: Language }> = ({ language }) => (
  <div className="docs-prompt-page max-w-full text-white pb-40">
    <section id="glass" className="fade-in scroll-mt-8 button-page-intro">
      <div className="docs-page-head">
        <h1 className="site-h1">{translations[language].components.glass}</h1>
      </div>
    </section>
    <GlassSpecimens language={language} />
  </div>
);

export default Glass;
