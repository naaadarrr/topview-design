import './dropdown-menu.css';
import { Fragment, useCallback, useEffect, useId, useRef, useState } from 'react';
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from 'react';

interface MenuItemBase {
  id: string;
  label: ReactNode;
  /** Leading icon, 16px. */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface DropdownMenuActionItem extends MenuItemBase {
  type?: 'item';
  /** Trailing shortcut hint, such as ⌘D. */
  shortcut?: ReactNode;
  /** danger paints the item red, for delete. */
  tone?: 'default' | 'danger';
  /** Highlights the current value, as a select. */
  selected?: boolean;
  /** Makes the item a radio row with a check mark. */
  checked?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuSubmenuItem extends MenuItemBase {
  type: 'submenu';
  /** Items of the next level. Submenus can nest. */
  items: DropdownMenuItem[];
}

export interface DropdownMenuSeparator {
  type: 'separator';
  id: string;
}

export interface DropdownMenuLabelItem {
  type: 'label';
  id: string;
  label: ReactNode;
}

export type DropdownMenuItem = DropdownMenuActionItem | DropdownMenuSubmenuItem | DropdownMenuSeparator | DropdownMenuLabelItem;

/** hover opens a submenu on pointer enter and keeps it open on click. click toggles it. */
export type SubmenuTrigger = 'hover' | 'click';

const ITEM_SELECTOR = ':scope > .tv-menu-item:not(:disabled), :scope > .tv-menu-row-wrap > .tv-menu-item:not(:disabled)';

const Chevron = () => (
  <svg className="tv-menu-chevron" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const Check = () => (
  <svg className="tv-menu-check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function hasSubmenu(items: DropdownMenuItem[]) {
  return items.some((item) => item.type === 'submenu');
}

function focusItem(body: Element | null, pick: (items: HTMLElement[]) => HTMLElement | undefined) {
  if (!body) return;
  const items = Array.from(body.querySelectorAll<HTMLElement>(ITEM_SELECTOR));
  pick(items)?.focus({ preventScroll: true });
}

/** Focuses the selected or checked item of a menu body, else its first item. */
function focusInitial(body: Element | null) {
  focusItem(body, (items) => items.find((el) => el.classList.contains('is-selected') || el.getAttribute('aria-checked') === 'true') ?? items[0]);
}

interface LevelProps {
  items: DropdownMenuItem[];
  level: number;
  path: string[];
  setPath: (update: (path: string[]) => string[]) => void;
  submenuTrigger: SubmenuTrigger;
  popup: boolean;
  onItemSelect: (item: DropdownMenuActionItem) => void;
}

function MenuLevel({ items, level, path, setPath, submenuTrigger, popup, onItemSelect }: LevelProps) {
  const depth = level - 1;

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, item: DropdownMenuItem) => {
    const current = event.currentTarget;
    const body = current.closest('.tv-menu-body');
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        focusItem(body, (list) => list[(list.indexOf(current) + delta + list.length) % list.length]);
        break;
      }
      case 'Home':
      case 'End':
        event.preventDefault();
        focusItem(body, (list) => (event.key === 'Home' ? list[0] : list[list.length - 1]));
        break;
      case 'ArrowRight':
        if (item.type === 'submenu') {
          event.preventDefault();
          setPath((p) => [...p.slice(0, depth), item.id]);
          requestAnimationFrame(() => focusInitial(current.parentElement?.querySelector(':scope > .tv-menu-panel > .tv-menu-body') ?? null));
        }
        break;
      case 'ArrowLeft':
      case 'Escape':
        if (level > 1) {
          event.preventDefault();
          event.stopPropagation();
          event.nativeEvent.stopImmediatePropagation();
          setPath((p) => p.slice(0, depth - 1));
          current.closest('.tv-menu-panel')?.parentElement?.querySelector<HTMLElement>(':scope > .tv-menu-item')?.focus({ preventScroll: true });
        }
        break;
      default:
        break;
    }
  };

  return (
    <>
      {items.map((item) => {
        if (item.type === 'separator') {
          return <div key={item.id} className="tv-menu-separator" role="separator" />;
        }
        if (item.type === 'label') {
          return (
            <div key={item.id} id={item.id} className="tv-menu-heading" role="presentation">
              {item.label}
            </div>
          );
        }
        if (item.type === 'submenu') {
          const open = path[depth] === item.id;
          const openSub = () => setPath((p) => [...p.slice(0, depth), item.id]);
          return (
            <div className="tv-menu-row-wrap" key={item.id}>
              <button
                type="button"
                role="menuitem"
                tabIndex={popup ? -1 : undefined}
                className="tv-menu-item has-submenu"
                aria-haspopup="menu"
                aria-expanded={open}
                disabled={item.disabled}
                onMouseEnter={(event) => {
                  if (popup) event.currentTarget.focus({ preventScroll: true });
                  if (submenuTrigger === 'hover' && !item.disabled) openSub();
                }}
                onClick={() => {
                  if (submenuTrigger === 'click' && open) setPath((p) => p.slice(0, depth));
                  else openSub();
                }}
                onKeyDown={(event) => onKeyDown(event, item)}
              >
                <span className="tv-menu-label">
                  {item.icon ? <span className="tv-menu-icon" aria-hidden="true">{item.icon}</span> : null}
                  <span>{item.label}</span>
                </span>
                <Chevron />
              </button>
              {open ? (
                <MenuPanel
                  items={item.items}
                  level={level + 1}
                  path={path}
                  setPath={setPath}
                  submenuTrigger={submenuTrigger}
                  popup={popup}
                  onItemSelect={onItemSelect}
                  ariaLabel={typeof item.label === 'string' ? item.label : undefined}
                />
              ) : null}
            </div>
          );
        }
        const classes = [
          'tv-menu-item',
          item.tone === 'danger' ? 'is-danger' : '',
          item.selected ? 'is-selected' : '',
        ]
          .filter(Boolean)
          .join(' ');
        const radio = item.checked !== undefined;
        return (
          <Fragment key={item.id}>
            <button
              type="button"
              role={radio ? 'menuitemradio' : 'menuitem'}
              aria-checked={radio ? item.checked : undefined}
              tabIndex={popup ? -1 : undefined}
              className={classes}
              disabled={item.disabled}
              onMouseEnter={(event) => {
                if (popup) event.currentTarget.focus({ preventScroll: true });
                if (submenuTrigger === 'hover' && path.length > depth) setPath((p) => p.slice(0, depth));
              }}
              onClick={() => onItemSelect(item)}
              onKeyDown={(event) => onKeyDown(event, item)}
            >
              <span className="tv-menu-label">
                {item.icon ? <span className="tv-menu-icon" aria-hidden="true">{item.icon}</span> : null}
                <span className="tv-menu-text">{item.label}</span>
              </span>
              {item.shortcut ? <kbd className="tv-menu-shortcut">{item.shortcut}</kbd> : null}
              {item.checked ? <Check /> : null}
            </button>
          </Fragment>
        );
      })}
    </>
  );
}

function MenuPanel(props: LevelProps & { ariaLabel?: string }) {
  const { items, level, ariaLabel } = props;
  return (
    <div
      className="tv-menu-panel"
      role="menu"
      aria-label={ariaLabel}
      data-level={level}
      data-nested={hasSubmenu(items) || level > 1 ? 'true' : undefined}
    >
      <span className="tv-menu-edge" aria-hidden="true" />
      <div className="tv-menu-body" data-scroll={hasSubmenu(items) ? undefined : 'true'}>
        <MenuLevel {...props} />
      </div>
    </div>
  );
}

export interface DropdownMenuPanelProps {
  items: DropdownMenuItem[];
  ariaLabel?: string;
  /** Submenu ids open on first render, from the first level down. */
  defaultOpenPath?: string[];
  submenuTrigger?: SubmenuTrigger;
  className?: string;
}

/**
 * Always-open menu panel in the page flow, with nested submenus that open to the right.
 * Use it for context menus and for showing a submenu. DropdownMenu renders the same panel in a popup.
 */
export function DropdownMenuPanel({
  items,
  ariaLabel,
  defaultOpenPath = [],
  submenuTrigger = 'hover',
  className,
}: DropdownMenuPanelProps) {
  const [path, setPathState] = useState<string[]>(defaultOpenPath);
  const setPath = useCallback((update: (p: string[]) => string[]) => setPathState(update), []);
  return (
    <div className={['tv-menu-static', className].filter(Boolean).join(' ')}>
      <MenuPanel
        items={items}
        level={1}
        path={path}
        setPath={setPath}
        submenuTrigger={submenuTrigger}
        popup={false}
        onItemSelect={(item) => item.onSelect?.()}
        ariaLabel={ariaLabel}
      />
    </div>
  );
}

export interface DropdownMenuTriggerProps {
  id?: string;
  'aria-haspopup': 'menu';
  'aria-expanded': boolean;
  'aria-controls': string;
  'data-state': 'open' | 'closed';
  'data-tv-dropdown-trigger': '';
  onClick: (event: ReactMouseEvent<HTMLElement>) => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
}

export type DropdownMenuAlign = 'start' | 'center' | 'end' | 'stretch';

export interface DropdownMenuProps {
  /** Renders the trigger. Spread the given props on a button. */
  trigger: (props: DropdownMenuTriggerProps) => ReactNode;
  items: DropdownMenuItem[];
  /** Controlled open state. Leave out for an uncontrolled menu. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** stretch matches the menu to the root width. Defaults to start. */
  align?: DropdownMenuAlign;
  /** Gap between trigger and menu in px. Defaults to --spacing-02 (4px). */
  sideOffset?: number;
  ariaLabel?: string;
  /** Closes the menu after an item is chosen. Defaults to true. */
  closeOnSelect?: boolean;
  submenuTrigger?: SubmenuTrigger;
  /** Id of the menu element. */
  contentId?: string;
  /** Id of the trigger element. */
  triggerId?: string;
  className?: string;
}

/** Trigger plus a popup menu: icons, shortcuts, disabled and danger items, separators, nested submenus. */
export function DropdownMenu({
  trigger,
  items,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  align = 'start',
  sideOffset,
  ariaLabel,
  closeOnSelect = true,
  submenuTrigger = 'hover',
  contentId,
  triggerId,
  className,
}: DropdownMenuProps) {
  const generatedId = useId();
  const menuId = contentId ?? generatedId;
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const [closing, setClosing] = useState(false);
  const [path, setPathState] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef(false);
  const setPath = useCallback((update: (p: string[]) => string[]) => setPathState(update), []);

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  const close = useCallback(
    (refocus: boolean) => {
      setOpen(false);
      setPathState([]);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setClosing(!reduced);
      if (refocus) rootRef.current?.querySelector<HTMLElement>('[data-tv-dropdown-trigger]')?.focus();
    },
    [setOpen],
  );

  const openMenu = (byKey: boolean) => {
    focusOnOpen.current = byKey;
    setClosing(false);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current) {
      focusInitial(rootRef.current?.querySelector(':scope > .tv-menu-popup > .tv-menu-body') ?? null);
    }
    const onPointer = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) close(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(true);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const style = sideOffset === undefined ? undefined : ({ '--tv-menu-offset': sideOffset + 'px' } as CSSProperties);
  const nested = hasSubmenu(items);

  return (
    <div className={['tv-dropdown', className].filter(Boolean).join(' ')} ref={rootRef}>
      {trigger({
        id: triggerId,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        'aria-controls': menuId,
        'data-state': open ? 'open' : 'closed',
        'data-tv-dropdown-trigger': '',
        onClick: (event) => {
          if (open) close(false);
          else openMenu(event.detail === 0);
        },
        onKeyDown: (event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            openMenu(true);
          }
        },
      })}
      {open || closing ? (
        <div
          id={menuId}
          className="tv-menu-panel tv-menu-popup"
          role="menu"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabel ? undefined : triggerId}
          data-level={1}
          data-align={align}
          data-nested={nested ? 'true' : undefined}
          data-state={open ? 'open' : 'closed'}
          style={style}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !open) setClosing(false);
          }}
        >
          <span className="tv-menu-edge" aria-hidden="true" />
          <div className="tv-menu-body" data-scroll={nested ? undefined : 'true'}>
            <MenuLevel
              items={items}
              level={1}
              path={path}
              setPath={setPath}
              submenuTrigger={submenuTrigger}
              popup
              onItemSelect={(item) => {
                item.onSelect?.();
                if (closeOnSelect) close(true);
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
