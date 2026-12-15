import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../../registry/button';
import { Language, translations } from '../../translations';

const STEP_COUNT = 3;

/** Generic cover + title + body guide. Inline card, three steps, dots jump to a step. */
const CoverTourSpecimen: React.FC<{ language: Language }> = ({ language }) => {
  const t = translations[language].overlays;
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(0);
  const last = step === STEP_COUNT - 1;
  const copy = t.coverGuideSteps[step];

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setStep((n) => Math.min(n + 1, STEP_COUNT - 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setStep((n) => Math.max(n - 1, 0));
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        className="tour-replay cover-tour-replay"
        onClick={() => {
          setStep(0);
          setOpen(true);
        }}
      >
        {t.coverGuideShow}
      </button>
    );
  }

  return (
    <div className="cover-tour" role="dialog" aria-label={t.coverGuideLabel} onKeyDown={onKeyDown}>
      <div className="cover-tour-cover" data-step={step + 1} aria-hidden="true">
        <span className="cover-tour-block is-a" />
        <span className="cover-tour-block is-b" />
        <span className="cover-tour-block is-c" />
      </div>
      <button type="button" className="cover-tour-close" aria-label={t.coverGuideClose} onClick={() => setOpen(false)}>
        <X size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div className="cover-tour-copy" aria-live="polite">
        <p className="cover-tour-title">{copy.title}</p>
        <p className="cover-tour-body">{copy.body}</p>
      </div>
      <div className="cover-tour-footer">
        <div className="cover-tour-dots">
          {Array.from({ length: STEP_COUNT }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`cover-tour-dot${index === step ? ' is-active' : ''}`}
              aria-label={`${t.coverGuideStepLabel} ${index + 1}`}
              aria-current={index === step ? 'step' : undefined}
              onClick={() => setStep(index)}
            />
          ))}
        </div>
        <Button
          size="md"
          className="tour-ink"
          onClick={() => {
            if (last) {
              setOpen(false);
              setStep(0);
              return;
            }
            setStep((n) => n + 1);
          }}
        >
          {last ? t.coverGuideDone : t.coverGuideContinue}
        </Button>
      </div>
    </div>
  );
};

export default CoverTourSpecimen;
