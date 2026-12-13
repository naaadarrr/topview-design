import './dialog.css';
import { useEffect, useId, useRef } from 'react';
import type { FormEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { Button } from './button';

export type DialogTone = 'default' | 'danger';
export type DialogPosition = 'fixed' | 'absolute' | 'static';

export interface DialogProps {
  /** Renders nothing while false. */
  open: boolean;
  /** Called for Cancel, the backdrop, and Escape. */
  onClose: () => void;
  title: ReactNode;
  /** Short confirm message under the title. */
  description?: ReactNode;
  /** Form fields or any custom content. */
  children?: ReactNode;
  /** Custom footer. Replaces the built-in Cancel and Confirm actions. */
  footer?: ReactNode;
  /** Built-in actions render when confirmLabel is set and footer is left out. */
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  onConfirm?: () => void;
  confirmDisabled?: boolean;
  /** danger turns the confirm action red for destructive actions. */
  tone?: DialogTone;
  /** When set, the panel is a form and the confirm action submits it. */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  /** fixed covers the viewport. absolute covers the nearest positioned ancestor. static renders the panel in flow, without backdrop. */
  position?: DialogPosition;
  /** Accessible name of the backdrop. */
  closeLabel?: string;
  /** Id given to the title element and read by the dialog. A generated id is used when omitted. */
  ariaLabelledBy?: string;
  /** Moves focus into the dialog when it opens (unless a field already took it) and returns it when it closes. */
  autoFocus?: boolean;
  closeOnBackdrop?: boolean;
  /** Defaults to true unless position is static. */
  closeOnEscape?: boolean;
  className?: string;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  confirmLabel,
  cancelLabel = 'Cancel',
  onConfirm,
  confirmDisabled = false,
  tone = 'default',
  onSubmit,
  position = 'fixed',
  closeLabel = 'Close',
  ariaLabelledBy,
  autoFocus,
  closeOnBackdrop = true,
  closeOnEscape,
  className,
}: DialogProps) {
  const generatedId = useId();
  const titleId = ariaLabelledBy ?? generatedId;
  const panelRef = useRef<HTMLElement | null>(null);
  const isStatic = position === 'static';
  const shouldFocus = autoFocus ?? !isStatic;
  const escapeCloses = closeOnEscape ?? !isStatic;

  useEffect(() => {
    if (!open || !shouldFocus) return;
    const previous = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    if (panel && !panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open, shouldFocus]);

  useEffect(() => {
    if (!open || !escapeCloses) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const owner = (document.activeElement as HTMLElement | null)?.closest('.tv-dialog-panel, .tv-modal-panel');
      if (owner && owner !== panelRef.current) return;
      onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, escapeCloses, onClose]);

  if (!open) return null;

  const trapTab = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (isStatic || event.key !== 'Tab' || !panelRef.current) return;
    const items: HTMLElement[] = [];
    panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE).forEach((el) => items.push(el));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const actions =
    footer ??
    (confirmLabel ? (
      <>
        <Button variant="neutral" className="tv-dialog-action" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant={tone === 'danger' ? 'danger' : 'white'}
          className="tv-dialog-action"
          data-tone={tone}
          type={onSubmit ? 'submit' : 'button'}
          disabled={confirmDisabled}
          onClick={onSubmit ? undefined : onConfirm}
        >
          {confirmLabel}
        </Button>
      </>
    ) : null);

  const content = (
    <>
      <h4 id={titleId} className="tv-dialog-title">{title}</h4>
      {description ? <p className="tv-dialog-description">{description}</p> : null}
      {children}
      {actions ? <div className="tv-dialog-footer">{actions}</div> : null}
    </>
  );

  const panelProps = {
    className: 'tv-dialog-panel',
    role: 'dialog',
    'aria-modal': isStatic ? undefined : true,
    'aria-labelledby': titleId,
    tabIndex: isStatic ? undefined : -1,
    onKeyDown: trapTab,
  } as const;

  const panel = onSubmit ? (
    <form
      {...panelProps}
      ref={(el) => {
        panelRef.current = el;
      }}
      onSubmit={(event) => {
        event.preventDefault();
        if (!confirmDisabled) onSubmit(event);
      }}
    >
      {content}
    </form>
  ) : (
    <div
      {...panelProps}
      ref={(el) => {
        panelRef.current = el;
      }}
    >
      {content}
    </div>
  );

  return (
    <div className={['tv-dialog', className].filter(Boolean).join(' ')} data-position={position}>
      {isStatic ? null : (
        <button
          type="button"
          className="tv-dialog-backdrop"
          aria-label={closeLabel}
          tabIndex={-1}
          onClick={closeOnBackdrop ? onClose : undefined}
        />
      )}
      {isStatic ? panel : <div className="tv-dialog-layer">{panel}</div>}
    </div>
  );
}
