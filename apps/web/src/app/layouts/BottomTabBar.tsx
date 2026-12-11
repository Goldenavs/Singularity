import { NavLink } from 'react-router';

const PRIMARY_TABS = [
  { to: '/quests/ce', label: 'Hub', end: true },
  { to: '/quests/ce/versus', label: 'Versus', end: false },
  { to: '/quests/ce/leaderboard', label: 'Ranks', end: false },
  { to: '/quests/ce/vault', label: 'Vault', end: false },
  { to: '/profile', label: 'Profile', end: false },
] as const;

export function BottomTabBar() {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {PRIMARY_TABS.map((tab) => (
          <li key={tab.to}>
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                [
                  'flex min-h-14 flex-col items-center justify-center border-t-2 px-1 font-hud text-xs font-semibold uppercase tracking-wider transition-colors',
                  isActive
                    ? 'border-primary text-accent-text'
                    : 'border-transparent text-muted hover:text-text',
                ].join(' ')
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
