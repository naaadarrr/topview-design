import React from 'react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './entry-specimens.css';

const UploadIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

const DropTile: React.FC<{ label: string; hover: string; drag: string }> = ({ label, hover, drag }) => (
  <button type="button" className="drop-tile">
    <UploadIcon size={20} />
    <span className="drop-label">
      <span className="drop-rest">{label}</span>
      <span className="drop-hover">{hover}</span>
      <span className="drop-drag">{drag}</span>
    </span>
  </button>
);

const Upload: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].upload;
  const toolbar = translations[language].controls.toolbarUpload;

  return (
    <div className="controlsSpecimens">
      <div className="stage">
        <div className="entry-board">
          <div className="entry-item">
            <button type="button" className="toolbar-icon-btn" aria-label={toolbar}>
              <span aria-hidden className="toolbar-icon-hover" />
              <UploadIcon size={16} />
            </button>
            <span className="entry-name">{t.iconName}</span>
          </div>
          <div className="entry-item">
            <div className="drop-frame">
              <DropTile label={t.tileLabel} hover={t.tileHover} drag={t.tileDrag} />
            </div>
            <span className="entry-name">{t.dropName}</span>
          </div>
          <div className="entry-item">
            <div className="drop-frame is-drag">
              <DropTile label={t.tileLabel} hover={t.tileHover} drag={t.tileDrag} />
            </div>
            <span className="entry-name">{t.dragName}</span>
          </div>
        </div>
      </div>
      <p className="caption">{t.note}</p>
    </div>
  );
};

export default Upload;
