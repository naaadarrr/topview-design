import React, { useState } from 'react';
import { Copy, Download, FolderInput, Link2, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Language, translations } from '../../translations';
import { DropdownMenu as Menu } from '../../registry/dropdown-menu';
import type { DropdownMenuItem } from '../../registry/dropdown-menu';
import './overlays-specimens.css';
import './menu-specimens.css';
import './product-specimens.css';
// Dots trigger reuses ToolbarIconButton from the controls specimens.
import './controls-specimens.css';

interface DropdownMenuProps {
  language: Language;
}

const MENU_TRIGGER_CLASS = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed bg-transparent border border-white/20 text-white hover:bg-white/5 active:bg-white/10 focus-visible:ring-white px-4 py-2.5 text-[14px] rounded-[var(--radius-02)]";

const SELECT_OPTIONS = ['selectOptionA', 'selectOptionB', 'selectOptionC', 'selectDelete'] as const;
type SelectOption = (typeof SELECT_OPTIONS)[number];
type SelectLabels = Record<SelectOption | 'selectLabel', string>;

// ToolPanel SelectParameter (stacked, default variant) on BoardDropdownMenu, PANEL_OVERLAY_* (b0c5a29),
// rendered with the shared registry/dropdown-menu.
const BoardSelect: React.FC<{ labels: SelectLabels; triggerLabel: string }> = ({ labels, triggerLabel }) => {
  const [value, setValue] = useState<SelectOption>('selectOptionA');
  const items: DropdownMenuItem[] = [];
  SELECT_OPTIONS.forEach((option) => {
    if (option === 'selectDelete') items.push({ type: 'separator', id: 'separator' });
    items.push({
      id: option,
      label: labels[option],
      tone: option === 'selectDelete' ? 'danger' : 'default',
      selected: option === value,
      onSelect: () => setValue(option),
    });
  });

  return (
    <Menu
      className="bsel-anchor"
      align="stretch"
      items={items}
      ariaLabel={labels.selectLabel}
      triggerId="menu-new-trigger"
      contentId="menu-new-content"
      trigger={(props) => (
        <button type="button" className={MENU_TRIGGER_CLASS} {...props}>
          {triggerLabel}
        </button>
      )}
    />
  );
};

const DOTS_ICON = <MoreHorizontal size={16} />;

// Project menu: a text trigger, collapsed by default, with nested submenus that open on hover or click.
const ProjectMenu: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].menu;
  const [quality, setQuality] = useState<'p1080' | 'k4'>('p1080');
  const items: DropdownMenuItem[] = [
    { id: 'duplicate', label: t.duplicate, icon: <Copy size={16} /> },
    {
      type: 'submenu',
      id: 'export',
      label: t.export,
      icon: <Download size={16} />,
      items: [
        { id: 'mp4-1080', label: t.export1080, checked: quality === 'p1080', onSelect: () => setQuality('p1080') },
        { id: 'mp4-4k', label: t.export4k, checked: quality === 'k4', onSelect: () => setQuality('k4') },
        {
          type: 'submenu',
          id: 'more-formats',
          label: t.moreFormats,
          items: [
            { id: 'gif', label: t.gif },
            { id: 'audio-only', label: t.audioOnly },
          ],
        },
      ],
    },
    {
      type: 'submenu',
      id: 'move-to',
      label: t.moveTo,
      icon: <FolderInput size={16} />,
      items: [
        { id: 'campaigns', label: t.campaigns },
        { id: 'brand-kit', label: t.brandKit },
        { id: 'archive', label: t.archive },
      ],
    },
    { type: 'separator', id: 'separator' },
    { id: 'delete', label: t.delete, icon: <Trash2 size={16} />, tone: 'danger' },
  ];

  return (
    <Menu
      className="project-menu"
      align="center"
      items={items}
      ariaLabel={t.projectMenuLabel}
      triggerId="menu-project-trigger"
      contentId="menu-project-content"
      trigger={(props) => (
        <button type="button" className={MENU_TRIGGER_CLASS} {...props}>
          {t.projectTrigger}
        </button>
      )}
    />
  );
};

// Dots menu: an icon button with three dots, for the quick actions on a card or a project row.
const DotsMenu: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].menu;
  const items: DropdownMenuItem[] = [
    { id: 'rename', label: t.rename, icon: <Pencil size={16} /> },
    { id: 'duplicate', label: t.duplicate, icon: <Copy size={16} /> },
    { id: 'copy-link', label: t.copyLink, icon: <Link2 size={16} /> },
    { type: 'separator', id: 'separator' },
    { id: 'delete', label: t.delete, icon: <Trash2 size={16} />, tone: 'danger' },
  ];

  return (
    <Menu
      className="dots-menu"
      align="end"
      items={items}
      ariaLabel={t.dotsMenuLabel}
      triggerId="menu-dots-trigger"
      contentId="menu-dots-content"
      trigger={(props) => (
        <button type="button" className="toolbar-icon-btn" aria-label={t.moreActions} {...props}>
          <span aria-hidden className="toolbar-icon-hover" />
          {DOTS_ICON}
        </button>
      )}
    />
  );
};


// Labeled menu: section titles group actions inside one panel.
const LabeledMenu: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].menu;
  const items: DropdownMenuItem[] = [
    { type: 'label', id: 'label-recent', label: t.labelRecent },
    { id: 'rename', label: t.rename, icon: <Pencil size={16} /> },
    { id: 'duplicate', label: t.duplicate, icon: <Copy size={16} /> },
    { type: 'separator', id: 'separator-labeled' },
    { type: 'label', id: 'label-organize', label: t.labelOrganize },
    { id: 'copy-link', label: t.copyLink, icon: <Link2 size={16} /> },
    { id: 'archive', label: t.archive, icon: <FolderInput size={16} /> },
    { type: 'separator', id: 'separator-labeled-danger' },
    { id: 'delete', label: t.delete, icon: <Trash2 size={16} />, tone: 'danger' },
  ];

  return (
    <Menu
      className="labeled-menu"
      align="center"
      items={items}
      ariaLabel={t.labeledMenuLabel}
      triggerId="menu-labeled-trigger"
      contentId="menu-labeled-content"
      trigger={(props) => (
        <button type="button" className={MENU_TRIGGER_CLASS} {...props}>
          {t.labeledTrigger}
        </button>
      )}
    />
  );
};

const DropdownMenu: React.FC<DropdownMenuProps> = ({ language }) => {
  const t = translations[language].menu;
  const c = translations[language].controls;
  const selectLabels: SelectLabels = {
    selectLabel: c.selectLabel,
    selectOptionA: c.selectOptionA,
    selectOptionB: c.selectOptionB,
    selectOptionC: c.selectOptionC,
    selectDelete: t.delete,
  };

  return (
    <div className="overlaySpecimens menuSpecimens" data-light-ready="">
      <div className="stage is-popover">
        <BoardSelect labels={selectLabels} triggerLabel={t.trigger} />
      </div>
      <div className="stage is-popover is-menu-cascade component-module-gap">
        <ProjectMenu language={language} />
      </div>
      <div className="stage is-popover component-module-gap">
        <DotsMenu language={language} />
      </div>
      <div className="stage is-popover component-module-gap">
        <LabeledMenu language={language} />
      </div>
    </div>
  );
};

export default DropdownMenu;
