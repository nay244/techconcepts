import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useProgress } from '../progress/useProgress';

// Reset clears everything, so no lesson needs to be known. A constant keeps the
// object stable across renders.
const NO_LESSONS: Record<string, number> = {};

type Focus = 'confirm' | 'button' | null;

/**
 * About's reset (prototypes/d29-pages.md §About; the page styles `.reset__do`): "Reset progress", then "Reset all
 * progress on this device?" with Reset and Cancel (Escape cancels). Focus moves to the question, and back to the
 * button afterwards. The live region stays on the page throughout and says "Progress cleared" after a reset. Nothing
 * is offered while storage is blocked: there is no progress.
 *
 * It also marks the section it stands in (`.kept`): `is-lit` while a lesson record is saved, which lights the laptop,
 * and `no-store` when storage is blocked, which changes the sentence above it. The page as served has neither, so the
 * laptop never goes out during a load.
 */
export function ResetProgress() {
  const { ready, available, data, reset } = useProgress(NO_LESSONS);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');
  const [focus, setFocus] = useState<Focus>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focus === 'confirm') confirmRef.current?.focus();
    if (focus === 'button') buttonRef.current?.focus();
    setFocus(null);
  }, [focus, confirming]);

  const lit = available && Object.keys(data.lessons).length > 0;
  useEffect(() => {
    if (!ready) return;
    const section = rootRef.current?.closest('.kept');
    section?.classList.toggle('is-lit', lit);
    section?.classList.toggle('no-store', !available);
  }, [ready, available, lit]);

  const back = () => {
    setConfirming(false);
    setFocus('button');
  };

  const show = ready && available;
  return (
    <div className="reset__do" ref={rootRef}>
      {show && !confirming ? (
        <button
          ref={buttonRef}
          type="button"
          className="key key--cap"
          onClick={() => {
            setMessage('');
            setConfirming(true);
            setFocus('confirm');
          }}
        >
          <span>Reset progress</span>
        </button>
      ) : null}
      {show && confirming ? (
        <div
          ref={confirmRef}
          className="reset__ask"
          role="group"
          aria-label="Reset all progress on this device?"
          tabIndex={-1}
          onKeyDown={(e: KeyboardEvent) => {
            if (e.key === 'Escape') back();
          }}
        >
          <p aria-hidden="true">Reset all progress on this device?</p>
          <button
            type="button"
            className="key"
            onClick={() => {
              reset();
              setMessage('Progress cleared');
              back();
            }}
          >
            <span>Reset</span>
          </button>
          <button type="button" className="key key--cap" onClick={back}>
            <span>Cancel</span>
          </button>
        </div>
      ) : null}
      <p className="reset__did" role="status">
        {message}
      </p>
    </div>
  );
}

export default ResetProgress;
