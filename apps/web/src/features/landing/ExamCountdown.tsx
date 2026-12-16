import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarClock } from 'lucide-react';
import { useEffect, useState } from 'react';

/** March 1, 2027 08:00 AM PHT (UTC+8) — target CELE date from SRS 3.2 */
const TARGET_EXAM_ISO = '2027-03-01T08:00:00+08:00';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(): TimeLeft {
  const diff = Math.max(0, new Date(TARGET_EXAM_ISO).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

interface ExamCountdownProps {
  compact?: boolean;
}

export function ExamCountdown({ compact = false }: ExamCountdownProps) {
  const prefersReducedMotion = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (compact) {
    return (
      <div className="clip-chamfer-sm inline-flex bg-line p-px">
        <div className="clip-chamfer-sm inline-flex flex-wrap items-center gap-2.5 bg-surface/90 px-3.5 py-1.5 backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5 font-hud text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
            <CalendarClock className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
            CELE · Mar 1, 2027
          </span>
          <span className="tabular-nums font-mono text-xs font-bold text-text">
            {String(timeLeft.days).padStart(2, '0')}d : {pad(timeLeft.hours)}h :{' '}
            {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
          </span>
        </div>
      </div>
    );
  }

  const cells = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HRS', value: pad(timeLeft.hours) },
    { label: 'MIN', value: pad(timeLeft.minutes) },
    { label: 'SEC', value: pad(timeLeft.seconds), tick: true },
  ];

  return (
    <div className="clip-chamfer-sm w-full max-w-md bg-line p-px">
      <div className="clip-chamfer-sm bg-surface px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-2 font-hud text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
            CELE Target Window
          </span>
          <span className="text-dim">Mar 1–2, 2027 · PHT</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {cells.map((cell) => (
            <div
              key={cell.label}
              className="overflow-hidden border border-line/80 bg-surface-2 px-2 py-2 text-center"
            >
              <div className="tabular-nums relative flex h-7 items-center justify-center font-mono text-xl font-bold text-text sm:h-8 sm:text-2xl">
                {cell.tick && !prefersReducedMotion ? (
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={cell.value}
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="inline-block"
                    >
                      {cell.value}
                    </motion.span>
                  </AnimatePresence>
                ) : (
                  <span>{cell.value}</span>
                )}
              </div>
              <div className="mt-0.5 font-hud text-[10px] font-semibold uppercase tracking-[0.12em] text-dim">
                {cell.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
