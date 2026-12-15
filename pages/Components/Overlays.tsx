import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { Language, translations } from '../../translations';
import './overlays-specimens.css';
import './product-specimens.css';
import './glass-specimens.css';
import { Button } from '../../registry/button';
import { Dialog } from '../../registry/dialog';
import { Popover } from '../../registry/popover';
import GuideBubbleSpecimen from './GuideBubbleSpecimen';
import CoverTourSpecimen from './CoverTourSpecimen';
import ModalSpecimen from './ModalSpecimen';
import DropdownMenu from './DropdownMenu';

interface OverlaysProps {
  language: Language;
}

const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <h3 className="site-h3 mb-6">
    {title}
  </h3>
);

// Specimen field text only, not a token. Matches a typical Shared Assets target.name
// so Save stays disabled until the value differs, as canRenameSharedAsset requires.
const DIALOG_NAME_INITIAL = 'Untitled';
const noop = () => {};

// Longer note on the same .tt bubble. Hover and keyboard focus open it.
// The pointer can rest on the note. Escape dismisses it until the pointer
// leaves. A touch tap pins it open until a tap outside or Escape.
const LongTooltip: React.FC<{ label: string; paragraphs: readonly string[] }> = ({ label, paragraphs }) => {
  const tooltipId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);
  const [pinned, setPinned] = useState(false);

  const pinOpen = () => {
    setDismissed(false);
    setPinned(true);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const root = rootRef.current;
      if (!root) return;
      const open = root.classList.contains('is-pinned')
        || root.matches(':hover')
        || root.contains(document.activeElement);
      if (!open) return;
      event.preventDefault();
      setDismissed(true);
      setPinned(false);
      const active = document.activeElement;
      if (active instanceof HTMLElement && root.contains(active)) active.blur();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const onDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (!root) return;
      if (event.target instanceof Node && root.contains(event.target)) return;
      setPinned(false);
      const active = document.activeElement;
      if (active instanceof HTMLElement && root.contains(active)) active.blur();
    };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [pinned]);

  return (
    <div
      ref={rootRef}
      className={`tt-wrap is-note${dismissed ? ' is-dismissed' : ''}${pinned ? ' is-pinned' : ''}`}
      data-side="top"
      onMouseLeave={() => {
        const root = rootRef.current;
        if (!root?.contains(document.activeElement)) setDismissed(false);
      }}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && rootRef.current?.contains(next)) return;
        requestAnimationFrame(() => {
          const root = rootRef.current;
          if (!root) return;
          const focused = root.contains(document.activeElement);
          const hovered = root.matches(':hover');
          if (!focused && !hovered) setDismissed(false);
        });
      }}
      onPointerUp={(event) => {
        if (event.pointerType === 'touch') pinOpen();
      }}
    >
      <div className="tt" id={tooltipId} role="tooltip">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <button
        type="button"
        className="overlay-trigger tt-icon"
        aria-label={label}
        aria-describedby={tooltipId}
      >
        <Info size={16} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
};

const Overlays: React.FC<OverlaysProps> = ({ language }) => {
  const t = translations[language].overlays;
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogName, setDialogName] = useState(DIALOG_NAME_INITIAL);
  const dialogSaveDisabled =
    dialogName.trim().length === 0 || dialogName.trim() === DIALOG_NAME_INITIAL;

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    setDialogName(DIALOG_NAME_INITIAL);
  }, []);

  return (
    <div className="overlaySpecimens space-y-24">
      <section id="overlays-popover" className="scroll-mt-8">
        <SectionHeading title={t.popover} />
        <div className="stage is-popover">
          <Popover
            open={popoverOpen}
            onOpenChange={setPopoverOpen}
            ariaLabel={t.popoverTitle}
            bodyClassName="share-body"
            trigger={(props) => (
              <Button variant="outline" {...props}>
                {t.popoverTrigger}
              </Button>
            )}
          >
            <div className="share-head">
              <p className="share-title">{t.popoverTitle}</p>
              <p className="share-desc">{t.popoverDescription}</p>
            </div>
            <div className="share-link">
              <input readOnly value={t.popoverLink} aria-label={t.popoverLink} />
              <button
                type="button"
                className="share-copy"
                onClick={() => {
                  const write = navigator.clipboard?.writeText(t.popoverLink);
                  if (write) {
                    write.then(() => {
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1500);
                    }).catch(() => {});
                  }
                }}
              >
                {copied ? t.popoverCopied : t.popoverCopy}
              </button>
            </div>
          </Popover>
        </div>
      </section>

      <section id="overlays-tooltip" className="scroll-mt-8">
        <SectionHeading title={t.tooltip} />
        <div className="glassSpecimens">
          <div className="stage is-tooltip">
            <div className="tt-places">
              {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
                <div className="tt-wrap" data-side={side} key={side}>
                  <div className="tt" role="tooltip">
                    {t.tooltipBody}
                  </div>
                  <button type="button" className="overlay-trigger tt-icon" aria-label={t.tooltipTrigger}>
                    <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="stage is-tooltip component-module-gap">
            <LongTooltip
              label={t.tooltipTrigger}
              paragraphs={[t.tooltipLongFirst, t.tooltipLongSecond]}
            />
          </div>
        </div>
      </section>

      <section id="overlays-tour" className="scroll-mt-8">
        <SectionHeading title={t.tour} />
        <div className="stage is-tour">
          <GuideBubbleSpecimen language={language} />
        </div>
        <div className="stage is-tour component-module-gap">
          <CoverTourSpecimen language={language} />
        </div>
      </section>

      <section id="overlays-dialog" className="scroll-mt-8">
        <SectionHeading title={t.dialog} />
        <div className="stage is-dialog-variants">
          <div className="dialog-variants">
            <div className="dialog-variant" id="overlays-dialog-actions">
              <Dialog
                open
                position="static"
                onClose={noop}
                ariaLabelledBy="dialog-actions-title"
                title={t.dialogActionsTitle}
                description={t.dialogActionsBody}
                cancelLabel={t.dialogCancel}
                confirmLabel={t.dialogConfirm}
                onConfirm={noop}
              />
            </div>
            <div className="dialog-variant" id="overlays-dialog-destructive">
              <Dialog
                open
                position="static"
                tone="danger"
                onClose={noop}
                ariaLabelledBy="dialog-destructive-title"
                title={t.dialogDestructiveTitle}
                description={t.dialogDestructiveBody}
                cancelLabel={t.dialogCancel}
                confirmLabel={t.dialogDestructiveAction}
                onConfirm={noop}
              />
            </div>
          </div>
        </div>

        <div className="stage component-module-gap" id="overlays-dialog-form">
          <button type="button" className="overlay-trigger" onClick={() => setDialogOpen(true)}>
            {t.dialogTrigger}
          </button>
          <Dialog
            open={dialogOpen}
            position="absolute"
            onClose={closeDialog}
            closeLabel={t.close}
            ariaLabelledBy="overlays-dialog-title"
            title={t.dialogTitle}
            cancelLabel={t.dialogCancel}
            confirmLabel={t.dialogSave}
            confirmDisabled={dialogSaveDisabled}
            onSubmit={closeDialog}
          >
            <label className="tv-dialog-field">
              {t.dialogNameLabel}
              <input
                autoFocus
                value={dialogName}
                maxLength={256}
                onChange={(event) => setDialogName(event.target.value)}
                className="tv-dialog-input"
              />
            </label>
          </Dialog>
        </div>
      </section>

      <section id="overlays-modal" className="scroll-mt-8">
        <SectionHeading title={t.modal} />
        {([
          ['select', 'modalTypeSelect'],
          ['confirm', 'modalTypeConfirm'],
          ['single', 'modalTypeSingle'],
        ] as const).map(([variant, labelKey]) => (
          <div className="modal-block" key={variant}>
            <p className="modal-type">
              <span lang="en">{translations.en.overlays[labelKey]}</span>
              <span aria-hidden="true"> · </span>
              <span lang="zh">{translations.zh.overlays[labelKey]}</span>
            </p>
            <div className="stage is-modal" data-modal-variant={variant}>
              <ModalSpecimen language={language} variant={variant} />
            </div>
          </div>
        ))}
      </section>

      <section id="overlays-menu" className="scroll-mt-8">
        <SectionHeading title={translations[language].components.menu} />
        <DropdownMenu language={language} />
      </section>

    </div>
  );
};

export default Overlays;
