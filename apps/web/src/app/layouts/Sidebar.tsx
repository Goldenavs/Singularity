import { APP_NAME } from '@singularity/shared';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Layers,
  Settings,
  ShoppingBag,
  Swords,
  Target,
  Trophy,
  User,
} from 'lucide-react';
import { NavLink } from 'react-router';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';

const PRIMARY_ITEMS = [
  { to: '/quests/ce', label: 'Hub', icon: Compass, end: true },
  { to: '/quests/ce/versus', label: 'Versus', icon: Swords, end: false },
  { to: '/quests/ce/leaderboard', label: 'Ranks', icon: Trophy, end: false },
  { to: '/quests/ce/vault', label: 'Vault', icon: BookOpen, end: false },
  { to: '/quests/ce/missions', label: 'Missions', icon: Target, end: false },
  { to: '/shop', label: 'Shop', icon: ShoppingBag, end: false },
] as const;

const UTILITY_ITEMS = [
  { to: '/profile', label: 'Profile', icon: User, end: false },
  { to: '/settings', label: 'Settings', icon: Settings, end: false },
] as const;

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (next: boolean) => void;
}

export function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const widthClass = isCollapsed ? 'lg:w-[88px]' : 'lg:w-[260px]';
  const railPaddingClass = isCollapsed ? 'pl-3 pr-6' : 'px-3';

  return (
    <>
      {/* Desktop spacer reserving exact width for the fixed frosted-glass rail */}
      <div
        className={`hidden shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:block ${widthClass}`}
      />

      <aside
        aria-label="App navigation rail"
        className={`fixed left-0 top-0 z-30 hidden h-dvh shrink-0 flex-col border-r border-line/70 bg-surface/72 shadow-[20px_0_40px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-[width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:flex ${widthClass}`}
      >
        {/* Draggable edge hitbox */}
        <motion.div
          onPanEnd={(_, info) => {
            if (info.offset.x < -45 && !isCollapsed) onToggleCollapse(true);
            else if (info.offset.x > 45 && isCollapsed) onToggleCollapse(false);
          }}
          className="absolute -right-2 top-0 z-40 h-full w-4 cursor-ew-resize"
        />

        {/* Unbroken Chamfered Pull Handle straddling the right edge (matches AuthSidebar) */}
        <motion.button
          type="button"
          onClick={() => onToggleCollapse(!isCollapsed)}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -20 && !isCollapsed) onToggleCollapse(true);
            else if (info.offset.x > 20 && isCollapsed) onToggleCollapse(false);
          }}
          aria-label={isCollapsed ? 'Expand navigation rail' : 'Collapse navigation rail'}
          className="group clip-chamfer-sm absolute -right-4 top-1/2 z-50 flex h-16 w-8 -translate-y-1/2 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-primary active:cursor-grabbing"
        >
          <span className="clip-chamfer-sm flex h-full w-full flex-col items-center justify-center gap-1 bg-surface text-muted transition-colors group-hover:bg-surface-2 group-hover:text-primary-text">
            <span className="h-1 w-1 rounded-full bg-current opacity-50" />
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
            <span className="h-1 w-1 rounded-full bg-current opacity-50" />
          </span>
        </motion.button>

        {/* Top Brand Row */}
        <div
          className={`flex h-18 shrink-0 items-center border-b border-line/60 transition-[padding] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${railPaddingClass}`}
        >
          <NavLink
            to="/"
            className="group flex w-full items-center gap-3 overflow-hidden"
            title={APP_NAME}
          >
            <div className="flex w-13 shrink-0 items-center justify-center">
              <SingularityEmblem size="sm" />
            </div>
            <div
              className={`min-w-0 overflow-hidden transition-opacity duration-200 ${
                isCollapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <span
                key={isCollapsed ? 'brand-closed' : 'brand-open'}
                className={!isCollapsed ? 'animate-glitch-in block' : 'block'}
              >
                <span className="hover-glitch-once block truncate whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.12em] text-text">
                  {APP_NAME}
                </span>
              </span>
            </div>
          </NavLink>
        </div>

        {/* Active Quest & Player Telemetry Strip (fixed height + nowrap so collapsing never stretches vertically) */}
        <div
          className={`shrink-0 border-b border-line/60 py-3 transition-[padding] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${railPaddingClass}`}
        >
          <NavLink
            to="/quests"
            title="Switch Quest (CELE)"
            className="group clip-chamfer-sm block bg-line/70 p-px transition-colors hover:bg-accent"
          >
            <div className="clip-chamfer-sm relative flex h-12 items-center gap-3 overflow-hidden bg-surface-2/90 px-2.5 transition-colors group-hover:bg-surface">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
              />
              <span className="clip-chamfer-sm relative z-10 flex h-8 w-8 shrink-0 items-center justify-center bg-accent/15 text-accent-text">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <div
                className={`relative z-10 min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-opacity duration-200 ${
                  isCollapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
              >
                <div
                  key={isCollapsed ? 'quest-closed' : 'quest-open'}
                  className={!isCollapsed ? 'animate-glitch-in' : ''}
                >
                  <p className="truncate font-hud text-xs font-bold uppercase tracking-[0.12em] text-text">
                    CELE Quest
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 whitespace-nowrap font-mono text-[11px] text-muted">
                    <span className="tabular-nums text-primary-text">1200 ELO</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-warning">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      0d
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </NavLink>
        </div>

        {/* Primary Navigation Links */}
        <nav
          aria-label="Sidebar navigation"
          className={`no-scrollbar flex flex-1 flex-col gap-1.5 overflow-y-auto overflow-x-hidden py-4 transition-[padding] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${railPaddingClass}`}
        >
          {PRIMARY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) =>
                  [
                    'group clip-chamfer-sm relative flex h-11 shrink-0 items-center p-px transition-colors',
                    isActive ? 'bg-primary/70' : 'bg-transparent hover:bg-line/80',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <span
                    className={[
                      'clip-chamfer-sm relative flex h-full w-full items-center gap-3 overflow-hidden px-2.5 transition-colors',
                      isActive
                        ? 'bg-surface-2/95 text-text'
                        : 'bg-transparent text-muted group-hover:bg-surface-2/70 group-hover:text-text',
                    ].join(' ')}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-0.5 bg-primary"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
                    />
                    <span
                      className={[
                        'relative z-10 flex h-6 w-8 shrink-0 items-center justify-center transition-colors',
                        isActive ? 'text-primary-text' : 'text-muted group-hover:text-accent-text',
                      ].join(' ')}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span
                      className={`relative z-10 min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-opacity duration-200 ${
                        isCollapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
                      }`}
                    >
                      {/* Separate expand glitch-in wrapper from hover-glitch-once so hover-out never replays glitch-in */}
                      <span
                        key={isCollapsed ? `${item.label}-closed` : `${item.label}-open`}
                        className={!isCollapsed ? 'animate-glitch-in block' : 'block'}
                      >
                        <span
                          className={[
                            'hover-glitch-once block truncate font-display text-xs font-bold uppercase tracking-[0.14em]',
                            isActive ? 'nav-energy-active' : '',
                          ].join(' ')}
                        >
                          {item.label}
                        </span>
                      </span>
                    </span>
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Utility Links (Profile & Settings) */}
        <div
          className={`shrink-0 space-y-1.5 border-t border-line/60 py-3 transition-[padding] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${railPaddingClass}`}
        >
          {UTILITY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) =>
                  [
                    'group clip-chamfer-sm relative flex h-10 shrink-0 items-center p-px transition-colors',
                    isActive ? 'bg-primary/70' : 'bg-transparent hover:bg-line/80',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <span
                    className={[
                      'clip-chamfer-sm relative flex h-full w-full items-center gap-3 overflow-hidden px-2.5 transition-colors',
                      isActive
                        ? 'bg-surface-2/95 text-text'
                        : 'bg-transparent text-muted group-hover:bg-surface-2/70 group-hover:text-text',
                    ].join(' ')}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-0.5 bg-primary"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
                    />
                    <span
                      className={[
                        'relative z-10 flex h-6 w-8 shrink-0 items-center justify-center transition-colors',
                        isActive ? 'text-primary-text' : 'text-muted group-hover:text-accent-text',
                      ].join(' ')}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span
                      className={`relative z-10 min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-opacity duration-200 ${
                        isCollapsed ? 'pointer-events-none opacity-0' : 'opacity-100'
                      }`}
                    >
                      <span
                        key={isCollapsed ? `${item.label}-closed` : `${item.label}-open`}
                        className={!isCollapsed ? 'animate-glitch-in block' : 'block'}
                      >
                        <span
                          className={[
                            'hover-glitch-once block truncate font-display text-xs font-bold uppercase tracking-[0.14em]',
                            isActive ? 'nav-energy-active' : '',
                          ].join(' ')}
                        >
                          {item.label}
                        </span>
                      </span>
                    </span>
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </aside>
    </>
  );
}
