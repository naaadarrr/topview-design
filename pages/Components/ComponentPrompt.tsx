import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, translations } from '../../translations';
import { BUTTON_PROMPT } from './ButtonInventory';
import './button-inventory.css';

const HOVER_PROMPT = `Add a Topview hover card to this project. Read https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/hover.css. Copy those treatments, including the html.light rules. Use only .hover-seedance, .hover-poster, .hover-quickstart, and .hf-tile. .hover-seedance also takes .material-frost .material-rim-own, so copy registry/material.css too. Hover is an edge highlight or sheen, plus glow and a bottom highlight. Do not substitute a brighter gray. Do not invent a new hover.`;

const specimen = (name: string, hash: string, rules: string) =>
  `Add a Topview ${name} to this project. Read the ${name} rules in the Topview design system and match the specimen at https://topview-design.vercel.app/#${hash}. ${rules} Do not invent a color, size, or control.`;

export const COMPONENT_PROMPTS: Record<string, string> = {
  'components-button': BUTTON_PROMPT,
  'controls-field': specimen('Field', 'components-controls/controls-field', 'The page renders .login-input. The label is .form-field-label, 14px medium, #ededed, 12px above the input. There is no helper text.'),
  'controls-input': specimen('Input area', 'components-controls/controls-input', 'Read https://topview-design.vercel.app/md/input.md. Width is 416px, radius is 16px (--radius-05), and the textarea min-height is 240px.'),
  'controls-search': specimen('Search', 'components-controls/controls-search', 'Read https://topview-design.vercel.app/md/search.md. Height is 40px. One variant shows the shortcut chip. The other variant has no shortcut.'),
  'controls-select': specimen('Select', 'components-controls/controls-select', 'Keep the with check variant and the search select on the Select page. A select holds a value. A dropdown menu holds actions.'),
  'controls-upload': specimen('Upload', 'components-controls/controls-upload', 'Read https://topview-design.vercel.app/md/upload.md. The toolbar icon is 32px. The tile is 96px.'),
  'controls-segment': specimen('Segment', 'components-controls/controls-segment', 'Use a segment for 2 to 5 short options so every option stays visible. The page renders .home-mode-tabs. The track is 40px tall. Each option is 36px tall, with padding 0 20px.'),
  'controls-checkbox': specimen('Checkbox', 'components-controls/controls-checkbox', 'The box is 16×16, with padding 2px and radius 2px. Checked fill is the current brand primary #731DFB.'),
  'controls-switch': specimen('Switch', 'components-controls/controls-switch', 'A switch takes effect as soon as it is flipped. One thing that is on or off is one switch, not two radios.'),
  'controls-radio': specimen('Radio', 'components-controls/controls-radio', 'Use a radio when the person picks one of several values. The ring is 18px. Checked color is #731DFB.'),
  'controls-slider': specimen('Slider', 'components-controls/controls-slider', 'Read https://topview-design.vercel.app/md/slider.md. The page shows a medium track, a ticked track, and a small track.'),
  'display-badge': specimen('Badge', 'components-display/display-badge', 'Use only the badge treatments shown on that page.'),
  'display-tag': specimen('Tag', 'components-display/display-tag', 'The page renders .model-tag. The border is 1px #4e4e52, the fill is transparent, and the radius is --radius-01 (6px).'),
  'display-avatar': specimen('Avatar', 'components-display/display-avatar', 'Use only the avatar shown on that page.'),
  'display-card': specimen('Card', 'components-display/display-card', 'Shell radius is 16px, padding is 4px, and fill is the frost material (.material-frost with .material-rim-own: #131313 at 82%, blur 24px). The card page also shows the hover treatments. Read https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/hover.css. Use only .hover-seedance, .hover-poster, .hover-quickstart, and .hf-tile. Hover is an edge highlight or sheen, plus glow and a bottom highlight. Do not substitute a brighter gray.'),
  'display-tabs': specimen('Tabs', 'components-display/display-tabs', 'Use only the tabs shown on that page.'),
  'display-breadcrumb': specimen('Breadcrumb', 'components-display/display-breadcrumb', 'Read https://topview-design.vercel.app/md/breadcrumb.md. Type is 14px. The separator is /. Ancestors use text-muted. The open folder is white in dark mode.'),
  'overlays-popover': specimen('Popover', 'components-overlays/overlays-popover', 'Radius is 16px. Width is 288px. Body padding is 8px. The panel sits 8px below the trigger.'),
  'overlays-tooltip': specimen('Tooltip', 'components-overlays/overlays-tooltip', 'The page renders .tt. The short label is one line, 30px tall, padding is 6px 10px, and radius is --radius-02 (8px). It can appear above, below, to the left, or to the right. The longer note keeps that background, highlight, radius, type, and padding. Its height grows, the text wraps, and the maximum width is 256px. It is plain text, with no title, link, or button.'),
  'overlays-tour': specimen('Tour', 'components-overlays/overlays-tour', 'The step sits bottom-left. Type is 11px medium, at white 35%.'),
  'overlays-hover-card': HOVER_PROMPT,
  'overlays-dialog': specimen('Dialog', 'components-overlays/overlays-dialog', 'Dialog titles use Instrument Sans at 16px / 22px / weight 600. Padding is 24px on all sides. Radius is 16px. Footer buttons are 32px tall. Confirmation variants have no top-right close control.'),
  'overlays-modal': specimen('Modal', 'components-overlays/overlays-modal', 'Read https://topview-design.vercel.app/md/modal.md. A modal is 540px wide, on a dimmed backdrop, with a title and a close icon. Radius is 20px. One variant has no footer and applies on click. Another has a footer with Cancel and Apply. A third has that footer with one Apply button on the right. Use a dialog for a short confirmation or input.'),
  'overlays-menu': specimen('Dropdown menu', 'components-overlays/overlays-menu', 'A dropdown menu holds actions. A control that holds a value is a select, not a menu. The page shows a select, a project menu with nested submenus, and a dots menu. Use only the variant shown.'),
  'glass-alert': specimen('Toast', 'components-feedback/glass-alert', 'Toast appears at the top of the page after the trigger is clicked. There are three content variants: icon, title, and body; icon and title; and a short prompt with no icon. Tones are Success, Error, Warning, and Info. Do not copy the toast dock as glass.'),
  'feedback-skeleton': specimen('Skeleton', 'components-feedback/feedback-skeleton', 'Use the Topview Skeleton component (registry/skeleton) while a surface is loading. Wrap the real content and it draws a bar for each line of text and a block for each image or control. Fill white 4.5%, highlight white 9%, slow shimmer that holds still under reduced motion. No border. Radius is --radius-03. On a light stage the fill is --border-subtle (#E5E5E5) and the highlight is #D6D6D6.'),
  'feedback-empty': specimen('Empty', 'components-feedback/feedback-empty', 'Read https://topview-design.vercel.app/md/empty.md. The tile is 56px and the folder glyph is 24px.'),
};

const ComponentPrompt: React.FC<{ language: Language; promptKey: string }> = ({ language, promptKey }) => {
  const t = translations[language].buttonInventory;
  const prompt = COMPONENT_PROMPTS[promptKey];
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [promptKey]);

  if (!prompt) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="prompt-copy" onClick={copy}>
      {copied ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />}
      {copied ? t.copiedCommand : t.copyCommand}
    </button>
  );
};

export default ComponentPrompt;
