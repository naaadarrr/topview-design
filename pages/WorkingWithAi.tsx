import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DESIGN_PATH, LLMS_URL, MCP_URL, ORIGIN } from '../agent/sections';
import { Language, translations } from '../translations';
import './Components/button-inventory.css';
import './working-with-ai.css';

const RULES_PATH = DESIGN_PATH;
const LLMS_PATH = '/llms.txt';
const SKILL_COMMAND = `npx skills add ${ORIGIN}`;

const PROMPT = {
  en: `You are using the Topview design system. Colors, sizes, and controls from training data do not count. Read ${LLMS_URL} first. Use only the roles and components it names. Do not invent a color, size, or control.`,
  zh: `你在用 Topview 的规范。训练数据里的颜色、尺寸和控件不算数。先读 ${LLMS_URL} 。只用里面点名的角色和组件。不新造颜色、尺寸、控件。`,
} as const;

const MCP_CLIENT_CONFIG = JSON.stringify(
  { mcpServers: { 'topview-design': { url: MCP_URL } } },
  null,
  2,
);

type CopiedTarget = 'prompt' | 'skill' | 'mcp' | null;

const WorkingWithAi: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].ai;
  const overview = translations[language].overview;
  const copyLabel = translations[language].buttonInventory;
  const [copied, setCopied] = useState<CopiedTarget>(null);
  const timer = useRef<number | null>(null);
  const prompt = PROMPT[language];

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

  const copyButton = (target: Exclude<CopiedTarget, null>, text: string, idle: string) => (
    <button type="button" className="prompt-copy" onClick={() => copyText(target, text)}>
      {copied === target ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
      {copied === target ? copyLabel.copiedCommand : idle}
    </button>
  );

  return (
    <div className="workingWithAi">
      <header className="workingWithAi-head">
        <h1 className="site-h1">{overview.ai}</h1>
        <p className="workingWithAi-line text-white">{t.line}</p>
      </header>

      <section className="workingWithAi-section">
        <div className="workingWithAi-row">
          <h2 className="site-h3">{t.promptTitle}</h2>
          {copyButton('prompt', prompt, copyLabel.copyCommand)}
        </div>
        <pre className="workingWithAi-prompt"><code>{prompt}</code></pre>
        <div className="workingWithAi-row">
          <a className="workingWithAi-file" href={LLMS_PATH} target="_blank" rel="noreferrer">{t.openLlms}</a>
          <a className="workingWithAi-file" href={RULES_PATH} target="_blank" rel="noreferrer">{t.openTopview}</a>
        </div>
      </section>

      <section className="workingWithAi-section">
        <div className="workingWithAi-row">
          <h2 className="site-h3">{t.skillTitle}</h2>
          {copyButton('skill', SKILL_COMMAND, t.copySkill)}
        </div>
        <p className="workingWithAi-body">{t.skillBody}</p>
        <pre className="workingWithAi-prompt"><code>{SKILL_COMMAND}</code></pre>
      </section>

      <section className="workingWithAi-section">
        <div className="workingWithAi-row">
          <h2 className="site-h3">{t.mcpTitle}</h2>
          {copyButton('mcp', MCP_CLIENT_CONFIG, t.copyMcp)}
        </div>
        <p className="workingWithAi-body">{t.mcpBody}</p>
        <pre className="workingWithAi-prompt"><code>{MCP_CLIENT_CONFIG}</code></pre>
      </section>
    </div>
  );
};

export default WorkingWithAi;
