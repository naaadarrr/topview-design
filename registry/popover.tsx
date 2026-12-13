import './popover.css';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode } from 'react';

export type PopoverAlign = 'start' | 'center' | 'end';

export interface PopoverTriggerProps {
  'aria-expanded': boolean;
  'aria-haspopup': 'dialog';
  'aria-controls': string;
  'data-state': 'open' | 'closed';
  'data-tv-popover-trigger': '';
  onClick: (event: ReactMouseEvent<HTMLElement>) => void;
}

export interface PopoverProps {
  /** Renders the trigger. Spread the given props on a button. */
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** Panel content. */
  children: ReactNode;
  /** Controlled open state. Leave out for an uncontrolled popover. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Panel edge that lines up with the trigger. Defaults to end. */
  align?: PopoverAlign;
  /** Gap between trigger and panel in px. Defaults to --spacing-03 (8px). */
  sideOffset?: number;
  /** Accessible name of the panel. */
  ariaLabel?: string;
  closeOnEscape?: boolean;
  closeOnOutsideClick?: boolean;
  className?: string;
  panelClassName?: string;
  /** Extra class on the scrolling body, for content layout. */
  bodyClassName?: string;
  id?: string;
}

export function Popover({
  trigger,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  align = 'end',
  sideOffset,
  ariaLabel,
  closeOnEscape = true,
  closeOnOutsideClick = true,
  className,
  panelClassName,
  bodyClassName,
  id,
}: PopoverProps) {
  const generatedId = useId();
  const panelId = id ?? generatedId;
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!closeOnOutsideClick) return;
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !closeOnEscape) return;
      setOpen(false);
      const root = rootRef.current;
      if (root && root.contains(document.activeElement)) {
        root.querySelector<HTMLElement>('[data-tv-popover-trigger]')?.focus();
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, closeOnEscape, closeOnOutsideClick, setOpen]);

  const style =
    sideOffset === undefined ? undefined : ({ '--tv-popover-offset': sideOffset + 'px' } as CSSProperties);

  return (
    <div className={['tv-popover', className].filter(Boolean).join(' ')} ref={rootRef}>
      {trigger({
        'aria-expanded': open,
        'aria-haspopup': 'dialog',
        'aria-controls': panelId,
        'data-state': open ? 'open' : 'closed',
        'data-tv-popover-trigger': '',
        onClick: () => setOpen(!open),
      })}
      {open ? (
        <div
          id={panelId}
          className={['tv-popover-panel', panelClassName].filter(Boolean).join(' ')}
          role="dialog"
          aria-label={ariaLabel}
          data-align={align}
          style={style}
        >
          <span className="tv-popover-edge" aria-hidden="true" />
          <div className={['tv-popover-body', bodyClassName].filter(Boolean).join(' ')}>{children}</div>
        </div>
      ) : null}
    </div>
  );
}
