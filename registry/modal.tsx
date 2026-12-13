import './modal.css';
import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  /** Renders nothing while false. */
  open: boolean;
  /** Called for the close icon, the backdrop, and Escape. */
  onClose: () => void;
  title: ReactNode;
  /** Accessible name of the close icon. */
  closeLabel: string;
  children: ReactNode;
  /** Optional footer bar. Leave it out for a modal without bottom actions. */
  footer?: ReactNode;
  /** Id given to the title element and read by the dialog. A generated id is used when omitted. */
  ariaLabelledBy?: string;
  /** fixed covers the viewport. absolute covers the nearest positioned ancestor. */
  position?: 'fixed' | 'absolute';
  /** Moves focus into the modal when it opens, returns it when it closes. */
  autoFocus?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  open,
  onClose,
  title,
  closeLabel,
  children,
  footer,
  ariaLabelledBy,
  position = 'fixed',
  autoFocus = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  className,
}: ModalProps) {
  const generatedId = useId();
  const titleId = ariaLabelledBy ?? generatedId;
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !autoFocus) return;
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open, autoFocus]);

  useEffect(() => {
    if (!open || !closeOnEscape) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const owner = (document.activeElement as HTMLElement | null)?.closest('.tv-modal-panel, .tv-dialog-panel');
      if (owner && owner !== panelRef.current) return;
      onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeOnEscape, onClose]);

  if (!open) return null;

  const trapTab = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !panelRef.current) return;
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

  return (
    <div className={['tv-modal', className].filter(Boolean).join(' ')} data-position={position}>
      <button
        type="button"
        className="tv-modal-backdrop"
        aria-label={closeLabel}
        tabIndex={-1}
        onClick={closeOnBackdrop ? onClose : undefined}
      />
      <div
        ref={panelRef}
        className="tv-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={trapTab}
      >
        <div className="tv-modal-header">
          <h2 id={titleId} className="tv-modal-title">{title}</h2>
          <button type="button" className="tv-modal-close" aria-label={closeLabel} onClick={onClose}>
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="tv-modal-body">{children}</div>
        {footer ? <div className="tv-modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}
