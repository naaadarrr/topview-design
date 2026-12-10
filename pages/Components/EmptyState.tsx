import React from 'react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './entry-specimens.css';

const EmptyState: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].emptyState;

  return (
    <div className="controlsSpecimens">
      <div className="stage">
        <div className="empty-nodata">
          <img src="/empty/icon_no_data.svg" width={120} height={120} alt="" />
          <p>{t.emptyCopy}</p>
        </div>
      </div>
      <p className="caption">{t.note}</p>
    </div>
  );
};

export default EmptyState;
