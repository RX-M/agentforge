import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { GripHorizontal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import tutorial from '../../tutorial.md?raw';
import { splitTutorial } from '../services/tutorial';

const sections = splitTutorial(tutorial);

type Position = { x: number; y: number };

export function TutorialPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState<Position | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const drag = useRef<{ pointerId: number; startX: number; startY: number; origin: Position } | null>(null);

  function clampPosition(next: Position): Position {
    const panel = panelRef.current;
    if (!panel) return next;
    return {
      x: Math.max(0, Math.min(next.x, window.innerWidth - panel.offsetWidth)),
      y: Math.max(0, Math.min(next.y, window.innerHeight - panel.offsetHeight)),
    };
  }

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [step]);

  useEffect(() => {
    if (!open) return;
    const keepOnScreen = () => setPosition((current) => {
      if (!current) return current;
      const next = clampPosition(current);
      return next.x === current.x && next.y === current.y ? current : next;
    });
    keepOnScreen();
    window.addEventListener('resize', keepOnScreen);
    return () => window.removeEventListener('resize', keepOnScreen);
  }, [open, step]);

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin: { x: rect.left, y: rect.top },
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    setPosition(clampPosition({
      x: active.origin.x + event.clientX - active.startX,
      y: active.origin.y + event.clientY - active.startY,
    }));
  }

  function moveWithKeyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const directions: Record<string, Position> = {
      ArrowLeft: { x: -20, y: 0 },
      ArrowRight: { x: 20, y: 0 },
      ArrowUp: { x: 0, y: -20 },
      ArrowDown: { x: 0, y: 20 },
    };
    const direction = directions[event.key];
    if (!direction || !panelRef.current) return;
    event.preventDefault();
    const rect = panelRef.current.getBoundingClientRect();
    setPosition(clampPosition({ x: rect.left + direction.x, y: rect.top + direction.y }));
  }

  return (
    <aside
      ref={panelRef}
      id="tutorial-panel"
      className="tutorial-panel pkd-card"
      hidden={!open}
      aria-label="Tutorial"
      style={position ? { left: position.x, top: position.y, right: 'auto' } : undefined}
    >
      <div className="tutorial-header">
        <h2 className="pkd-heading pkd-heading-3 pkd-text-primary">
          <button
            type="button"
            className="tutorial-drag-handle"
            aria-label="Move tutorial panel: drag or use arrow keys"
            title="Drag or use arrow keys to move"
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
            onLostPointerCapture={() => { drag.current = null; }}
            onKeyDown={moveWithKeyboard}
          >
            <GripHorizontal aria-hidden="true" size={16} /> TUTORIAL
          </button>
        </h2>
        <button type="button" className="pkd-button pkd-button-secondary text-xs" onClick={onClose}>
          CLOSE
        </button>
      </div>
      {sections.length ? (
        <>
          <p className="tutorial-progress pkd-text-mono" aria-live="polite">
            STEP {step + 1} OF {sections.length}
          </p>
          <div className="tutorial-content" ref={contentRef}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ h1: 'h3', h2: 'h4', h3: 'h5', h4: 'h6' }}>
              {sections[step]}
            </ReactMarkdown>
          </div>
          <nav className="tutorial-navigation" aria-label="Tutorial steps">
            <button type="button" className="pkd-button pkd-button-secondary text-xs" disabled={step === 0} onClick={() => setStep(step - 1)}>
              PREVIOUS
            </button>
            <button type="button" className="pkd-button pkd-button-primary text-xs" disabled={step === sections.length - 1} onClick={() => setStep(step + 1)}>
              NEXT
            </button>
          </nav>
        </>
      ) : (
        <p className="tutorial-content">The tutorial has no sections. Add a top-level heading to tutorial.md.</p>
      )}
    </aside>
  );
}
