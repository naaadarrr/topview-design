import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  AGENT_SECTIONS,
  LLMS_URL,
  MCP_TOOLS,
  MCP_URL,
} from '../agent/sections';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './working-with-ai.css';

const RULES_PATH = '/agents/topview.md';
const LLMS_PATH = '/llms.txt';

const PROPOSAL_PROMPT = `你在用 Topview 的规范。先读 ${LLMS_URL} 。只用里面点名的角色和组件。不新造颜色、尺寸、控件。`;

type CopiedTarget = 'prompt' | 'llms' | 'mcp' | null;

const WorkingWithAi: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].ai;
  const overview = translations[language].overview;
  const copyLabel = translations[language].buttonInventory;
  const copyIdle = translations[language].agent.copy;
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
    <div className="workingWithAi">
      <header className="workingWithAi-head">
        <h1 className="site-h1">{overview.ai}</h1>
        <p className="workingWithAi-line text-white/70">{t.line}</p>
      </header>

      <section className="workingWithAi-section">
        <h2 className="site-h3">{t.promptTitle}</h2>
        <p className="workingWithAi-prompt text-white/70">{PROPOSAL_PROMPT}</p>
        <button type="button" className="prompt-copy" onClick={() => copyText('prompt', PROPOSAL_PROMPT)}>
          {copied === 'prompt' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
          {copied === 'prompt' ? copyLabel.copiedCommand : copyLabel.copyCommand}
        </button>
      </section>

      <section className="workingWithAi-section">
        <h2 className="site-h3">{t.markdownTitle}</h2>
        <a className="workingWithAi-file" href={RULES_PATH} target="_blank" rel="noreferrer">
          {overview.viewMarkdown}
        </a>
        <ul className="workingWithAi-links">
          {AGENT_SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={section.hash}>{section.title}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="workingWithAi-section">
        <h2 className="site-h3">{t.llmsTitle}</h2>
        <a className="workingWithAi-file" href={LLMS_PATH} target="_blank" rel="noreferrer">
          {t.llmsTitle}
        </a>
        <button type="button" className="prompt-copy" onClick={() => copyText('llms', LLMS_URL)}>
          {copied === 'llms' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
          {copied === 'llms' ? copyLabel.copiedCommand : overview.copyLlms}
        </button>
      </section>

      <section className="workingWithAi-section">
        <h2 className="site-h3">{t.mcpTitle}</h2>
        <button type="button" className="prompt-copy" onClick={() => copyText('mcp', MCP_URL)}>
          {copied === 'mcp' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
          {copied === 'mcp' ? copyLabel.copiedCommand : copyIdle}
        </button>
        <ul className="workingWithAi-tools">
          {MCP_TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default WorkingWithAi;
