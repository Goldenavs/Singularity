import { BookOpen, Compass, Swords, Trophy, User } from 'lucide-react';
import { NavLink } from 'react-router';

const PRIMARY_TABS = [
  { to: '/quests/ce', label: 'Hub', icon: Compass, end: true },
  { to: '/quests/ce/versus', label: 'Versus', icon: Swords, end: false },
  { to: '/quests/ce/leaderboard', label: 'Ranks', icon: Trophy, end: false },
  { to: '/quests/ce/vault', label: 'Vault', icon: BookOpen, end: false },
  { to: '/profile', label: 'Profile', icon: User, end: false },
] as const;

export function BottomTabBar() {
  return (
    <nav
      aria-label="Primary navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="clip-chamfer-sm pointer-events-auto bg-line/85 p-px shadow-2xl shadow-black/40">
        <ul className="clip-chamfer-sm grid grid-cols-5 bg-surface/82 backdrop-blur-xl">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <li key={tab.to}>
                <NavLink
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    [
                      'group relative flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 transition-colors',
                      isActive ? 'text-primary-text' : 'text-muted hover:text-text',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 top-0 h-0.5 bg-primary"
                        />
                      )}
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span
                        className={[
                          'font-display text-[10px] font-bold uppercase tracking-[0.1em]',
                          isActive ? 'nav-energy-active' : '',
                        ].join(' ')}
                      >
                        {tab.label}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
