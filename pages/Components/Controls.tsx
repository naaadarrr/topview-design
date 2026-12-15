import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Language, translations } from '../../translations';
import './controls-specimens.css';
import './product-specimens.css';
import Upload from './Upload';

interface ControlsProps {
  language: Language;
}

const SectionHeading: React.FC<{ title: string; note?: string }> = ({ title, note }) => (
  <>
    <h3 className={note ? 'site-h3 mb-2' : 'site-h3 mb-6'}>{title}</h3>
    {note ? (
      <p className="mb-6 max-w-xl font-sans text-[14px] leading-[20px] text-white/60">{note}</p>
    ) : null}
  </>
);

const CheckIcon = () => (
  <svg className="check" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const CircleIcon = () => (
  <svg className="radio-mark" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const RadioCheckedIcon = () => (
  <svg className="radio-mark" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="8.5" fill="none" stroke="var(--topview-purple)" strokeWidth="1" />
    <circle cx="9" cy="9" r="6" fill="var(--topview-purple)" />
  </svg>
);

const FormCheckbox: React.FC<{
  checked: boolean;
  label: string;
  disabled?: boolean;
  showFocus?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}> = ({ checked, label, disabled = false, showFocus = false, onCheckedChange }) => (
  <label className={`choice-row${disabled ? ' is-disabled' : ''}`}>
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      tabIndex={showFocus ? -1 : undefined}
      className={`form-checkbox${checked ? ' is-checked' : ''}${showFocus ? ' show-focus' : ''}${disabled ? ' is-disabled' : ''}`}
      onClick={() => onCheckedChange?.(!checked)}
    >
      {checked ? <CheckIcon /> : null}
    </button>
    <span>{label}</span>
  </label>
);

const RadioOption: React.FC<{
  selected: boolean;
  label: string;
  showHover?: boolean;
  onSelect?: () => void;
}> = ({ selected, label, showHover = false, onSelect }) => (
  <button
    type="button"
    role="radio"
    aria-checked={selected}
    tabIndex={onSelect ? 0 : -1}
    className={`radio-option${selected ? ' is-selected' : ''}${showHover ? ' show-hover' : ''}`}
    onClick={onSelect}
  >
    {selected ? <RadioCheckedIcon /> : <CircleIcon />}
    <span>{label}</span>
  </button>
);

const ChevronDown = () => (
  <svg className="chevron" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const SearchIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const SearchField: React.FC<{
  placeholder: string;
  shortcut?: string;
  defaultValue?: string;
  disabled?: boolean;
  showFocus?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
}> = ({ placeholder, shortcut, defaultValue = '', disabled = false, showFocus = false, inputRef }) => (
  <label className={`search-field${shortcut ? '' : ' no-shortcut'}${disabled ? ' is-disabled' : ''}${showFocus ? ' show-focus' : ''}`}>
    <SearchIcon />
    <input
      ref={inputRef}
      type="search"
      placeholder={placeholder}
      defaultValue={defaultValue}
      disabled={disabled}
      tabIndex={disabled || showFocus ? -1 : undefined}
      aria-label={placeholder}
    />
    {shortcut ? (
      <kbd aria-hidden="true">
        {[...shortcut].map((glyph, index) => (
          <span key={`${glyph}-${index}`} className={'⌘⌥⌃⇧'.includes(glyph) ? 'is-symbol' : undefined}>{glyph}</span>
        ))}
      </kbd>
    ) : null}
  </label>
);

const PromptSurface: React.FC<{
  placeholder: string;
}> = ({ placeholder }) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState('');

  const resize = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    resize();
  }, [value]);

  return (
    <div className="prompt-surface">
      <textarea
        ref={ref}
        value={value}
        placeholder={placeholder}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
};

const BoardSwitch: React.FC<{
  checked: boolean;
  onCheckedChange?: (next: boolean) => void;
  size?: 'default' | 'sm';
  disabled?: boolean;
  showFocus?: boolean;
  ariaLabel: string;
}> = ({
  checked,
  onCheckedChange,
  size = 'default',
  disabled = false,
  showFocus = false,
  ariaLabel,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    data-state={checked ? 'checked' : 'unchecked'}
    data-size={size}
    disabled={disabled}
    onClick={(event) => {
      event.stopPropagation();
      if (disabled) return;
      onCheckedChange?.(!checked);
    }}
    className={`board-switch${showFocus ? ' show-focus' : ''}${disabled ? ' is-disabled' : ''}`}
  >
    <span className="board-switch-thumb" data-state={checked ? 'checked' : 'unchecked'} />
  </button>
);

const OPTIONS = ['selectOptionA', 'selectOptionB', 'selectOptionC'] as const;

const CheckedSelect: React.FC<{
  labels: Record<(typeof OPTIONS)[number] | 'selectLabel', string>;
}> = ({ labels }) => {
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState<(typeof OPTIONS)[number]>('selectOptionA');
  return (
    <div>
      <div className="select-label">{labels.selectLabel}</div>
      <button
        type="button"
        className="select-trigger"
        data-state={open ? 'open' : 'closed'}
        onClick={() => setOpen((next) => !next)}
      >
        <span>{labels[value]}</span>
        <ChevronDown />
      </button>
      {open && (
        <div className="select-menu is-below-trigger">
          <span className="select-menu-edge" aria-hidden />
          <div className="select-menu-body">
            {OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={`select-item select-item-check${option === value ? ' is-active' : ''}`}
                onClick={() => setValue(option)}
              >
                <span>{labels[option]}</span>
                {option === value ? <CheckIcon /> : null}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const DefaultSelect: React.FC<{
  labels: Record<(typeof OPTIONS)[number] | 'selectLabel', string>;
}> = ({ labels }) => {
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState<(typeof OPTIONS)[number]>('selectOptionA');
  return (
    <div>
      <div className="select-label">{labels.selectLabel}</div>
      <button
        type="button"
        className="select-trigger"
        data-state={open ? 'open' : 'closed'}
        onClick={() => setOpen((next) => !next)}
      >
        <span>{labels[value]}</span>
        <ChevronDown />
      </button>
      {open && (
        <div className="select-menu is-below-trigger">
          <span className="select-menu-edge" aria-hidden />
          <div className="select-menu-body">
            {OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={`select-item${option === value ? ' is-active' : ''}`}
                onClick={() => {
                  setValue(option);
                  setOpen(false);
                }}
              >
                {labels[option]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const SEGMENTED = ['segmentOverview', 'segmentActivity', 'segmentFiles', 'segmentSettings'] as const;

type SegmentOption = {
  id: string;
  label: string;
  icon?: React.ReactNode;
};

const SegmentIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg className="home-mode-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    {children}
  </svg>
);

const SegmentedTabs: React.FC<{
  options: SegmentOption[];
  defaultValue: string;
  ariaLabel: string;
  size?: 'regular' | 'small';
}> = ({ options, defaultValue, ariaLabel, size = 'regular' }) => {
  const [value, setValue] = useState(defaultValue);
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const active = list.querySelector<HTMLButtonElement>(`[data-tab-id="${value}"]`);
      if (!active) return;
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={listRef}
      className={`home-mode-tabs${size === 'small' ? ' is-small' : ''}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      <span aria-hidden="true" className="home-mode-edge is-soft" />
      {indicator ? (
        <span
          aria-hidden="true"
          className="home-mode-indicator"
          style={{ left: indicator.left, width: indicator.width }}
        >
          <span aria-hidden="true" className="home-mode-edge" />
        </span>
      ) : null}
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="tab"
          data-tab-id={option.id}
          aria-selected={value === option.id}
          className={`home-mode-tab${value === option.id ? ' is-active' : ''}`}
          onClick={() => setValue(option.id)}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
};

const SearchSelect: React.FC<{
  placeholder: string;
  empty: string;
  options: string[];
  query: string;
  onQuery?: (query: string) => void;
}> = ({ placeholder, empty, options, query, onQuery }) => {
  const matches = options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="select-menu is-search">
      <span className="select-menu-edge" aria-hidden />
      <label className="select-search">
        <SearchIcon />
        <input
          type="search"
          value={query}
          placeholder={placeholder}
          aria-label={placeholder}
          readOnly={!onQuery}
          onChange={(event) => onQuery?.(event.target.value)}
        />
      </label>
      <div className="select-menu-body" role="listbox">
        {matches.length > 0 ? (
          matches.map((option) => (
            <button key={option} type="button" role="option" className="select-item">
              {option}
            </button>
          ))
        ) : (
          <div className="select-empty">{empty}</div>
        )}
      </div>
    </div>
  );
};

const BoardSlider: React.FC<{
  min?: number;
  max?: number;
  value: number;
  onChange?: (value: number) => void;
  showTicks?: boolean;
  size?: 'md' | 'sm';
  disabled?: boolean;
}> = ({ min = 1, max = 4, value, onChange, showTicks = false, size = 'md', disabled = false }) => {
  const ticks = useMemo(() => {
    const list: number[] = [];
    for (let n = min; n <= max; n += 1) list.push(n);
    return list;
  }, [min, max]);
  const span = max - min || 1;
  const thumbPx = size === 'sm' ? 12 : 16;
  const percent = ((value - min) / span) * 100;
  const thumbLeft = `calc(${percent}% + ${(0.5 - percent / 100) * thumbPx}px)`;

  const setFromClientX = (track: HTMLElement, clientX: number) => {
    if (disabled) return;
    const rect = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const raw = min + p * span;
    onChange?.(Math.min(max, Math.max(min, Math.round(raw))));
  };

  return (
    <div className={`board-slider${size === 'sm' ? ' is-sm' : ''}${disabled ? ' is-disabled' : ''}`}>
      <div
        className="board-slider-root"
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        tabIndex={disabled ? -1 : 0}
        onClick={(event) => setFromClientX(event.currentTarget, event.clientX)}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
            event.preventDefault();
            onChange?.(Math.min(max, value + 1));
          }
          if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
            event.preventDefault();
            onChange?.(Math.max(min, value - 1));
          }
        }}
      >
        <div className="board-slider-track">
          <div className="board-slider-range" style={{ width: `${percent}%` }} />
        </div>
        <span className="board-slider-thumb" style={{ left: thumbLeft }} />
      </div>
      {showTicks && (
        <div className="board-slider-ticks">
          {ticks.map((tick) => {
            const p = ((tick - min) / span) * 100;
            const left = `calc(${p}% + ${(0.5 - p / 100) * thumbPx}px)`;
            return (
              <span
                key={tick}
                className={`board-slider-tick${tick === value ? ' is-current' : ''}`}
                style={{ left }}
              >
                {tick}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

const PasswordEye: React.FC<{ clipId: string }> = ({ clipId }) => (
  <svg className="password-eye" viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <clipPath id={clipId}>
        <path className="password-eye-lid" />
      </clipPath>
    </defs>
    <circle className="password-eye-pupil" cx="12" cy="12" r="3" clipPath={`url(#${clipId})`} />
    <path className="password-eye-lid" />
    <path className="password-eye-lash" pathLength={1} d="M4.4 14.6 3 16.4" />
    <path className="password-eye-lash" pathLength={1} d="M9 16.6 8.5 19" />
    <path className="password-eye-lash" pathLength={1} d="M15 16.6 15.5 19" />
    <path className="password-eye-lash" pathLength={1} d="M19.6 14.6 21 16.4" />
  </svg>
);

const PasswordField: React.FC<{ showLabel: string; hideLabel: string }> = ({ showLabel, hideLabel }) => {
  const [visible, setVisible] = useState(false);
  const clipId = `password-eye${useId().replace(/:/g, '')}`;

  return (
    <div className="login-password">
      <input
        className="login-input"
        type={visible ? 'text' : 'password'}
        placeholder="Password"
        aria-label="Password"
        autoComplete="off"
      />
      <button
        type="button"
        className={`login-password-toggle${visible ? ' is-open' : ''}`}
        aria-pressed={visible}
        aria-label={visible ? hideLabel : showLabel}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => setVisible((open) => !open)}
      >
        <PasswordEye clipId={clipId} />
      </button>
    </div>
  );
};

const Controls: React.FC<ControlsProps> = ({ language }) => {
  const t = translations[language].controls;
  const [notify, setNotify] = useState(false);
  const [sliderMd, setSliderMd] = useState(2);
  const [sliderTicks, setSliderTicks] = useState(3);
  const [sliderSm, setSliderSm] = useState(2);
  const [proof, setProof] = useState('');
  const [keepCopy, setKeepCopy] = useState(true);
  const [resolution, setResolution] = useState<'compact' | 'comfortable'>('comfortable');
  const [menuQuery, setMenuQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="controlsSpecimens space-y-24">
      <div className="space-y-24">
        <h2 className="site-h2">{t.fieldsTitle}</h2>

      <section id="controls-field" className="scroll-mt-8" data-light-ready="">
        <SectionHeading title={t.fieldTitle} />
        <div className="stage">
          <div className="field-stack">
            <div className="login-fields">
              <input className="login-input" type="email" placeholder="Email" aria-label="Email" />
              <PasswordField showLabel={t.passwordShow} hideLabel={t.passwordHide} />
            </div>
          </div>
        </div>
        <div className="stage component-module-gap">
          <div className="field-stack">
            <div className="form-field">
              <label className="form-field-label" htmlFor="activity-proof">{t.textareaLabel}</label>
              <input
                id="activity-proof"
                className="login-input"
                type="text"
                value={proof}
                placeholder={t.textareaPlaceholder}
                onChange={(event) => setProof(event.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="controls-input" className="scroll-mt-8">
        <SectionHeading title={t.inputTitle} />
        <div className="stage">
          <PromptSurface placeholder={t.inputPlaceholder} />
        </div>
      </section>

      <section id="controls-search" className="scroll-mt-8">
        <SectionHeading title={t.searchTitle} />
        <div className="stage">
          <SearchField
            placeholder={t.searchPlaceholder}
            shortcut={t.searchShortcut}
            inputRef={searchRef}
          />
        </div>
        <div className="stage component-module-gap">
          <SearchField placeholder={t.searchPlaceholder} />
        </div>
      </section>

      <section id="controls-select" className="scroll-mt-8" data-light-ready="">
        <SectionHeading title={t.selectTitle} />
        <div className="stage stage-open">
          <DefaultSelect
            labels={{
              selectLabel: t.selectLabel,
              selectOptionA: t.selectOptionA,
              selectOptionB: t.selectOptionB,
              selectOptionC: t.selectOptionC,
            }}
          />
        </div>
        <div className="stage stage-open component-module-gap">
          <div>
            <CheckedSelect
              labels={{
                selectLabel: t.selectLabel,
                selectOptionA: t.selectOptionA,
                selectOptionB: t.selectOptionB,
                selectOptionC: t.selectOptionC,
              }}
            />
          </div>
        </div>

        <div className="stage stage-open component-module-gap">
          <div>
          <SearchSelect
            placeholder={t.searchSelectPlaceholder}
            empty={t.searchSelectEmpty}
            query={menuQuery}
            onQuery={setMenuQuery}
            options={[
              t.searchAll,
              t.searchProjects,
              t.searchDocuments,
              t.searchImages,
              t.searchMedia,
              t.searchArchive,
            ]}
          />
          </div>
        </div>
        <div className="stage stage-open component-module-gap">
          <figure>
            <SearchSelect
              placeholder={t.searchSelectPlaceholder}
              empty={t.searchSelectEmpty}
              query={t.searchSelectMiss}
              options={[]}
            />
          </figure>
        </div>
      </section>

      <section id="controls-segment" className="scroll-mt-8">
        <SectionHeading title={t.segmentTitle} />
        <div className="stage">
          <SegmentedTabs
            ariaLabel={t.segmentTitle}
            defaultValue="segmentOverview"
            options={[
              { id: 'segmentOverview', label: t.segmentOverview },
              { id: 'segmentActivity', label: t.segmentActivity },
              { id: 'segmentFiles', label: t.segmentFiles },
              { id: 'segmentSettings', label: t.segmentSettings },
            ]}
          />
        </div>
        <div className="stage component-module-gap">
          <SegmentedTabs
            ariaLabel={t.segmentOfficial}
            defaultValue="official"
            size="small"
            options={[
              { id: 'official', label: t.segmentOfficial },
              { id: 'thirdParty', label: t.segmentThirdParty },
            ]}
          />
        </div>
        <div className="stage component-module-gap">
          <SegmentedTabs
            ariaLabel={t.segmentSkillLibrary}
            defaultValue="library"
            size="small"
            options={[
              {
                id: 'mySkills',
                label: t.segmentMySkills,
                icon: (
                  <SegmentIcon>
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5 19c1.2-3.2 3.6-5 7-5s5.8 1.8 7 5" />
                  </SegmentIcon>
                ),
              },
              {
                id: 'library',
                label: t.segmentSkillLibrary,
                icon: (
                  <SegmentIcon>
                    <path d="M4 5h7v14H4z" />
                    <path d="M13 5h7v14h-7z" />
                  </SegmentIcon>
                ),
              },
              {
                id: 'create',
                label: t.segmentCreateSkill,
                icon: (
                  <SegmentIcon>
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </SegmentIcon>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section id="controls-upload" className="scroll-mt-8">
        <SectionHeading title={translations[language].upload.title} />
        <Upload language={language} />
      </section>
      </div>

      <div className="space-y-24">
        <h2 className="site-h2">{t.choicesTitle}</h2>

      <section id="controls-checkbox" className="scroll-mt-8">
        <SectionHeading title={t.checkboxTitle} />
        <div className="stage">
          <FormCheckbox checked={keepCopy} label={t.choiceCopy} onCheckedChange={setKeepCopy} />
        </div>
      </section>

      <section id="controls-switch" className="scroll-mt-8">
        <SectionHeading title={t.switchTitle} />
        <div className="stage">
          <div className="choice-row" onClick={() => setNotify((on) => !on)}>
            <BoardSwitch checked={notify} onCheckedChange={setNotify} ariaLabel={t.choiceNotify} />
            <span>{t.choiceNotify}</span>
          </div>
        </div>
      </section>

      <section id="controls-radio" className="scroll-mt-8">
        <SectionHeading title={t.radioTitle} />
        <div className="stage">
          <div className="radio-field">
            <span className="radio-field-label">{t.radioLabel}</span>
            <div className="radio-group" role="radiogroup" aria-label={t.radioLabel}>
              <RadioOption
                selected={resolution === 'compact'}
                label={t.radioCompact}
                onSelect={() => setResolution('compact')}
              />
              <RadioOption
                selected={resolution === 'comfortable'}
                label={t.radioComfortable}
                onSelect={() => setResolution('comfortable')}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="controls-slider" className="scroll-mt-8">
        <SectionHeading title={t.sliderTitle} />
        <div className="stage">
          <div className="flex w-full max-w-[320px] flex-col gap-8">
            <BoardSlider value={sliderMd} onChange={setSliderMd} />
            <BoardSlider value={sliderTicks} onChange={setSliderTicks} showTicks />
            <BoardSlider value={sliderSm} onChange={setSliderSm} size="sm" />
          </div>
        </div>
      </section>
      </div>

    </div>
  )
};

export default Controls;
