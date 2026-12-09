import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { LLMS_URL } from '../agent/sections';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './start.css';

const RULES_PATH = '/agents/topview.md';

const PROPOSAL_PROMPT = `你在用 Topview 的规范。先读 ${LLMS_URL} 。只用里面点名的角色和组件。不新造颜色、尺寸、控件。`;

type CopiedTarget = 'prompt' | 'llms' | null;

const Start: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overview;
  const copyLabel = translations[language].buttonInventory;
  const [copied, setCopied] = useState<CopiedTarget>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copyText = async (target: Exclude<CopiedTarget, null>, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(target);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="overview">
      <header className="overview-head">
        <div className="overview-head-row">
          <h1 className="overview-title">{t.title}</h1>
          <div className="overview-actions">
            <button type="button" className="prompt-copy" onClick={() => copyText('prompt', PROPOSAL_PROMPT)}>
              {copied === 'prompt' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
              {copied === 'prompt' ? copyLabel.copiedCommand : copyLabel.copyCommand}
            </button>
            <button type="button" className="prompt-copy" onClick={() => copyText('llms', LLMS_URL)}>
              {copied === 'llms' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
              {copied === 'llms' ? copyLabel.copiedCommand : t.copyLlms}
            </button>
            <a className="prompt-copy" href={RULES_PATH} target="_blank" rel="noreferrer">
              {t.viewMarkdown}
            </a>
          </div>
        </div>
        <p className="overview-line text-white/70">{t.line}</p>
      </header>

      <div className="overview-cards">
        <a className="overview-card" href="#colors">
          <h2 className="site-h3">{t.foundations}</h2>
          <p>{t.foundationsBody}</p>
        </a>
        <a className="overview-card" href="#components-controls">
          <h2 className="site-h3">{t.components}</h2>
          <p>{t.componentsBody}</p>
        </a>
      </div>
    </div>
  );
};

export default Start;
