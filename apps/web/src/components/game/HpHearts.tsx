import { Heart, HeartCrack } from 'lucide-react';

interface HpHeartsProps {
  hp: number;
  maxHp?: number;
  justDamaged?: boolean;
}

export function HpHearts({ hp, maxHp = 3, justDamaged = false }: HpHeartsProps) {
  return (
    <div
      className="inline-flex items-center gap-1.5"
      aria-label={`Player integrity: ${hp} of ${maxHp} hearts`}
    >
      {Array.from({ length: maxHp }).map((_, i) => {
        const alive = i < hp;
        return alive ? (
          <Heart key={i} className="h-4 w-4 fill-danger text-danger" aria-hidden="true" />
        ) : (
          <HeartCrack key={i} className="h-4 w-4 text-dim/60" aria-hidden="true" />
        );
      })}
      <span className="tabular-nums ml-1 font-mono text-xs font-semibold text-muted">
        {hp}/{maxHp}
      </span>
      {justDamaged && (
        <span className="ml-1 font-mono text-xs font-bold text-danger" role="status">
          -1 HP
        </span>
      )}
    </div>
  );
}
