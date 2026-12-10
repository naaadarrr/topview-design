import React from 'react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './entry-specimens.css';

const Breadcrumb: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].breadcrumb;
  const path = `${t.root} / ${t.folder} / ${t.current}`;

  return (
    <div className="controlsSpecimens">
      <div className="stage">
        <nav className="crumb" aria-label={t.navLabel} title={path}>
          <button type="button">{t.root}</button>
          <span className="crumb-sep" aria-hidden="true">/</span>
          <button type="button" className="crumb-ancestor">{t.folder}</button>
          <span className="crumb-sep" aria-hidden="true">/</span>
          <button type="button" className="crumb-current" aria-current="page">{t.current}</button>
        </nav>
      </div>
      <p className="caption">{t.note}</p>
    </div>
  );
};

export default Breadcrumb;
