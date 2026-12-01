import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './start.css';

const RULES_PATH = '/agents/topview.md';

const PROPOSAL_PROMPT = `你在为 Topview 出方案，不是写生产代码。先让我写清用户价值、场景和期望。这三件没齐就停。齐了再读 https://topview-design.vercel.app/agents/topview.md 。只用里面点名的组件和角色。缺的写明缺。不新造尺寸、颜色、控件。方案用组件名描述界面，不贴源码。`;

const Start: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overview;
  const copyLabel = translations[language].buttonInventory;
  const [copied, setCopied] = useState(false);
  const [rules, setRules] = useState('');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(RULES_PATH)
      .then((response) => response.text())
      .then((text) => {
        if (alive) setRules(text);
      })
      .catch(() => {
        if (alive) setRules('');
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROPOSAL_PROMPT);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overview">
      <header>
        <h1 className="overview-title">{t.title}</h1>
        <p className="overview-line text-white/70">{t.line}</p>
        <button type="button" className="prompt-copy" onClick={copy}>
          {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
          {copied ? copyLabel.copiedCommand : copyLabel.copyCommand}
        </button>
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

      <div className="overview-source">
        <a className="overview-file" href={RULES_PATH}>{RULES_PATH}</a>
        <div className="overview-frame">
          <pre>{rules}</pre>
        </div>
      </div>
    </div>
  );
};

export default Start;
