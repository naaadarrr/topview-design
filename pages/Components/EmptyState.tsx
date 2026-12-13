import React from 'react';
import { Folder } from 'lucide-react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './entry-specimens.css';

const EmptyState: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].emptyState;

  return (
    <div className="controlsSpecimens">
      <div className="stage">
        <div className="empty-nodata">
          <div className="empty-board-icon" aria-hidden="true">
            <Folder size={24} strokeWidth={1.5} />
            <span className="empty-board-icon-edge" />
          </div>
          <p>{t.emptyCopy}</p>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
