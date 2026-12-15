import React, { useState } from 'react';
import { Check, Clock, Columns2, Columns3, Images, LayoutGrid, Table2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Language, translations } from '../../translations';
import { Modal } from '../../registry/modal';
import { Button } from '../../registry/button';

export type ModalVariant = 'select' | 'confirm' | 'single';

interface ModalItem {
  id: string;
  icon: LucideIcon;
  featured: boolean;
}

const ITEMS: ModalItem[] = [
  { id: 'grid', icon: LayoutGrid, featured: true },
  { id: 'split', icon: Columns2, featured: true },
  { id: 'table', icon: Table2, featured: false },
  { id: 'gallery', icon: Images, featured: false },
  { id: 'board', icon: Columns3, featured: false },
  { id: 'timeline', icon: Clock, featured: false },
];

/**
 * Specimen content for the shared Modal (registry/modal).
 * select: no footer, choosing a row applies it and closes.
 * confirm: footer with the current choice, Cancel and Apply.
 * single: that same footer, with one Apply button on the right.
 */
const ModalSpecimen: React.FC<{ language: Language; variant: ModalVariant }> = ({ language, variant }) => {
  const t = translations[language].overlays;
  const copy = Object.fromEntries(t.modalItems.map((item) => [item.id, item]));
  const [open, setOpen] = useState(true);
  const [reopened, setReopened] = useState(false);
  const [applied, setApplied] = useState(ITEMS[0].id);
  const [draft, setDraft] = useState(ITEMS[0].id);
  const selected = variant === 'select' ? applied : draft;

  const close = () => setOpen(false);
  const apply = () => {
    setApplied(draft);
    setOpen(false);
  };
  const pick = (id: string) => {
    if (variant === 'select') {
      setApplied(id);
      setOpen(false);
    } else {
      setDraft(id);
    }
  };

  const renderRow = (item: ModalItem) => {
    const Icon = item.icon;
    const isSelected = selected === item.id;
    return (
      <button
        key={item.id}
        type="button"
        role="radio"
        aria-checked={isSelected}
        className={'modal-row' + (isSelected ? ' is-selected' : '')}
        onClick={() => pick(item.id)}
      >
        <span className="modal-row-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.5} />
        </span>
        <span className="modal-row-copy">
          <span className="modal-row-title">{copy[item.id].title}</span>
          <span className="modal-row-tags">{copy[item.id].tags}</span>
          <span className="modal-row-body">{copy[item.id].body}</span>
        </span>
        {isSelected ? <Check className="modal-row-check" size={16} strokeWidth={1.75} aria-hidden="true" /> : null}
      </button>
    );
  };

  const footer =
    variant === 'select' ? undefined : (
      <>
        <p className="modal-selected" aria-live="polite">
          <span className="modal-selected-label">{t.modalSelected}</span>
          <span className="modal-selected-name">{copy[draft].title}</span>
        </p>
        <div className="modal-actions">
          {variant === 'confirm' ? (
            <Button variant="neutral" onClick={close}>{t.dialogCancel}</Button>
          ) : null}
          <Button variant="white" onClick={apply}>{t.modalApply}</Button>
        </div>
      </>
    );

  return (
    <>
      {open ? null : (
        <button
          type="button"
          className="overlay-trigger"
          onClick={() => {
            setDraft(applied);
            setReopened(true);
            setOpen(true);
          }}
        >
          {t.modalOpen}
        </button>
      )}
      <Modal
        open={open}
        onClose={close}
        title={t.modalTitle}
        closeLabel={t.close}
        position="absolute"
        autoFocus={reopened}
        footer={footer}
      >
        <div role="radiogroup" aria-label={t.modalTitle}>
          <p className="modal-section-label">{t.modalSectionFeatured}</p>
          <div className="modal-list">{ITEMS.filter((item) => item.featured).map(renderRow)}</div>
          <p className="modal-section-label is-spaced">{t.modalSectionAll}</p>
          <div className="modal-list">{ITEMS.filter((item) => !item.featured).map(renderRow)}</div>
        </div>
      </Modal>
    </>
  );
};

export default ModalSpecimen;
