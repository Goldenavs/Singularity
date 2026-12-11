import { APP_NAME } from '@singularity/shared';
import { NavLink } from 'react-router';
import { useTheme, type ThemePreference } from '../providers';

const SIDEBAR_ITEMS = [
  { to: '/quests/ce', label: 'Hub', end: true },
  { to: '/quests/ce/versus', label: 'Versus', end: false },
  { to: '/quests/ce/leaderboard', label: 'Ranks', end: false },
  { to: '/quests/ce/vault', label: 'Vault', end: false },
  { to: '/profile', label: 'Profile', end: false },
  { to: '/quests/ce/missions', label: 'Missions', end: false },
  { to: '/shop', label: 'Shop', end: false },
] as const;

const THEME_OPTIONS: ThemePreference[] = ['system', 'dark', 'light'];

export function Sidebar() {
  const { theme, setTheme } = useTheme();

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-line bg-surface p-4 lg:flex">
      <NavLink to="/" className="mb-6 flex items-center gap-3">
        <span className="accretion-ring flex h-8 w-8 items-center justify-center rounded-full p-0.5">
          <span className="h-full w-full rounded-full bg-bg" />
        </span>
        <span className="font-display text-sm font-extrabold uppercase tracking-[0.06em] text-text">
          {APP_NAME}
        </span>
      </NavLink>

      <nav aria-label="Sidebar navigation" className="flex flex-1 flex-col gap-1">
        {SIDEBAR_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              [
                'flex min-h-11 items-center border-l-2 px-3 font-hud text-sm font-semibold uppercase tracking-wider transition-colors',
                isActive
                  ? 'border-primary bg-surface-2 text-accent-text'
                  : 'border-transparent text-muted hover:bg-surface-2 hover:text-text',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line pt-4">
        <p className="mb-2 font-hud text-xs font-semibold uppercase tracking-wider text-dim">
          Theme
        </p>
        <div className="grid grid-cols-3 gap-1">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setTheme(opt)}
              aria-pressed={theme === opt}
              className={[
                'min-h-9 cursor-pointer border px-2 font-hud text-xs font-semibold uppercase transition-colors',
                theme === opt
                  ? 'border-accent bg-surface-2 text-accent-text'
                  : 'border-line text-muted hover:text-text',
              ].join(' ')}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
