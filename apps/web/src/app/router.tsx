import { APP_NAME } from '@singularity/shared';
import { createBrowserRouter, Link, type RouteObject } from 'react-router';
import { AppShell } from './layouts/AppShell';
import { useTheme } from './providers';

function PlaceholderScreen({ title, srs }: { title: string; srs: string }) {
  return (
    <section className="space-y-4">
      <p className="font-hud text-xs font-semibold uppercase tracking-[0.08em] text-accent-text">
        SRS {srs}
      </p>
      <h1 className="font-hud text-2xl font-bold text-text lg:text-3xl">{title}</h1>
      <p className="text-muted">
        Placeholder route scaffolded on{' '}
        <code className="font-mono text-sm">feat/project-setup</code>.
      </p>
    </section>
  );
}

function LandingPlaceholder() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-bg px-4 py-12 text-center text-text">
      <div className="accretion-ring mb-6 flex h-16 w-16 items-center justify-center rounded-full p-1">
        <div className="h-full w-full rounded-full bg-bg" />
      </div>
      <h1 className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] sm:text-5xl">
        {APP_NAME}
      </h1>
      <p className="mt-3 text-base text-muted">Reach your singularity.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/quests/ce"
          className="inline-flex min-h-11 items-center bg-primary px-5 font-hud text-sm font-semibold uppercase tracking-[0.06em] text-on-primary transition-colors hover:bg-primary-hover"
        >
          Enter CE Hub
        </Link>
        <Link
          to="/quests"
          className="inline-flex min-h-11 items-center border border-line bg-surface px-5 font-hud text-sm font-semibold uppercase tracking-[0.06em] text-text transition-colors hover:border-accent hover:text-accent-text"
        >
          View Quests
        </Link>
      </div>

      <div className="mt-8 flex items-center gap-2">
        {(['system', 'dark', 'light'] as const).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setTheme(opt)}
            aria-pressed={theme === opt}
            className={[
              'min-h-9 cursor-pointer border px-3 font-hud text-xs font-semibold uppercase',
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
  );
}

export const routes: RouteObject[] = [
  { path: '/', element: <LandingPlaceholder /> },
  { path: '/auth', element: <PlaceholderScreen title="Sign In & Claim" srs="FR-LND-05" /> },
  { path: '/auth/callback', element: <PlaceholderScreen title="Auth Callback" srs="8.3" /> },
  { path: '/play/:sessionId', element: <PlaceholderScreen title="Core Arena" srs="FR-ARN-01" /> },
  { path: '/checkout/return', element: <PlaceholderScreen title="Confirming Payment" srs="7.3" /> },
  {
    path: '/c/:ghostCode',
    element: <PlaceholderScreen title="Challenge a Friend" srs="FR-VSA-06" />,
  },
  {
    element: <AppShell />,
    children: [
      { path: '/quests', element: <PlaceholderScreen title="Quest Selection" srs="FR-QST-01" /> },
      {
        path: '/quests/:questSlug',
        element: <PlaceholderScreen title="Mode Hub" srs="FR-HUB-01" />,
      },
      {
        path: '/quests/:questSlug/missions',
        element: <PlaceholderScreen title="Daily Quests & Mistakes Inbox" srs="FR-MIS-01" />,
      },
      {
        path: '/quests/:questSlug/leaderboard',
        element: <PlaceholderScreen title="Leaderboards" srs="FR-LDR-01" />,
      },
      {
        path: '/quests/:questSlug/vault',
        element: <PlaceholderScreen title="Reviewer Vault" srs="FR-VLT-01" />,
      },
      {
        path: '/quests/:questSlug/versus',
        element: <PlaceholderScreen title="Versus Arena" srs="FR-VSA-01" />,
      },
      {
        path: '/quests/:questSlug/mock',
        element: <PlaceholderScreen title="Mock Board Simulator" srs="FR-HUB-06" />,
      },
      {
        path: '/quests/:questSlug/snap',
        element: <PlaceholderScreen title="Snap & Solve" srs="6.4" />,
      },
      {
        path: '/profile',
        element: <PlaceholderScreen title="Profile & Dossier" srs="FR-PRF-01" />,
      },
      { path: '/settings', element: <PlaceholderScreen title="Settings" srs="FR-SET-01" /> },
      { path: '/shop', element: <PlaceholderScreen title="Tactical Shop" srs="FR-SHP-01" /> },
      {
        path: '/legal',
        element: <PlaceholderScreen title="About, Attributions & Privacy" srs="11.2" />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
