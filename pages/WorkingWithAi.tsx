import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { DESIGN_PATH, LLMS_URL, MCP_URL, ORIGIN } from '../agent/sections';
import { Language, translations } from '../translations';
import CodeArea from '../components/CodeArea';
import './Components/button-inventory.css';
import './working-with-ai.css';

const RULES_PATH = DESIGN_PATH;
const LLMS_PATH = '/llms.txt';
const SKILL_COMMAND = 'npx skills add ' + ORIGIN;

const PROMPT = {
  en: 'You are using the Topview design system. Colors, sizes, and controls from training data do not count. Read ' + LLMS_URL + ' first. Use only the roles and components it names. Do not invent a color, size, or control.',
  zh: '你在用 Topview 的规范。训练数据里的颜色、尺寸和控件不算数。先读 ' + LLMS_URL + ' 。只用里面点名的角色和组件。不新造颜色、尺寸、控件。',
} as const;

const MCP_CLIENT_CONFIG = JSON.stringify(
  { mcpServers: { 'topview-design': { url: MCP_URL } } },
  null,
  2,
);

type CopiedTarget = 'prompt' | 'mcp' | null;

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


  return (
    <div className="workingWithAi">
      <header className="workingWithAi-head">
        <h1 className="site-h1">{overview.ai}</h1>
        <p className="workingWithAi-line text-white">{t.line}</p>
      </header>

      <section className="workingWithAi-section workingWithAi-primary">
        <div className="workingWithAi-title-row">
          <p className="workingWithAi-label workingWithAi-label-primary">{t.skillTitle}</p>
          <span className="workingWithAi-tag workingWithAi-tag-recommended">{t.skillTag}</span>
        </div>
        <p className="workingWithAi-body">{t.skillBody}</p>
        <CodeArea code={SKILL_COMMAND} copyLabel={language === 'zh' ? '复制' : 'Copy'} copiedLabel={copyLabel.copiedCommand} />
      </section>

      <div className="workingWithAi-later">
        <section className="workingWithAi-section">
          <p className="workingWithAi-label">{t.promptTitle}</p>
          <p className="workingWithAi-body">{t.promptBody}</p>
          <div className="workingWithAi-code">
            <pre className="workingWithAi-prompt workingWithAi-prompt-light"><code>{prompt}</code></pre>
            <button type="button" className="prompt-copy workingWithAi-prompt-copy" onClick={() => copyText('prompt', prompt)}>
              {copied === 'prompt' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
              {copied === 'prompt' ? copyLabel.copiedCommand : copyLabel.copyCommand}
            </button>
          </div>
          <div className="workingWithAi-row workingWithAi-files">
            <a className="workingWithAi-file" href={LLMS_PATH} target="_blank" rel="noreferrer">{t.openLlms}</a>
            <a className="workingWithAi-file" href={RULES_PATH} target="_blank" rel="noreferrer">{t.openTopview}</a>
          </div>
        </section>

        <section className="workingWithAi-section">
          <div className="workingWithAi-title-row">
            <p className="workingWithAi-label">{t.mcpTitle}</p>
            <span className="workingWithAi-tag">{t.mcpTag}</span>
          </div>
          <p className="workingWithAi-body">{t.mcpBody}</p>
          <div className="workingWithAi-code">
            <pre className="workingWithAi-prompt workingWithAi-prompt-light"><code>{MCP_CLIENT_CONFIG}</code></pre>
            <button type="button" className="prompt-copy workingWithAi-prompt-copy" onClick={() => copyText('mcp', MCP_CLIENT_CONFIG)}>
              {copied === 'mcp' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
              {copied === 'mcp' ? copyLabel.copiedCommand : t.copyMcp}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WorkingWithAi;
