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

export function ExamCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HRS', value: pad(timeLeft.hours) },
    { label: 'MIN', value: pad(timeLeft.minutes) },
    { label: 'SEC', value: pad(timeLeft.seconds) },
  ];

  return (
    <div className="clip-chamfer-sm w-full max-w-md bg-line p-px">
      <div className="clip-chamfer-sm bg-surface px-4 py-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-hud font-semibold uppercase tracking-[0.1em] text-muted">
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
              className="border border-line/80 bg-surface-2 px-2 py-2 text-center"
            >
              <div className="tabular-nums font-mono text-xl font-bold text-text sm:text-2xl">
                {cell.value}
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
