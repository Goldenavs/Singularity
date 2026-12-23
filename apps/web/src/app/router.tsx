import { createBrowserRouter, type RouteObject } from 'react-router';
import { ArenaPage } from '@/features/arena/ArenaPage';
import { ModeHubPage } from '@/features/hub/ModeHubPage';
import { LandingPage } from '@/features/landing/LandingPage';
import { LeaderboardPage } from '@/features/leaderboard/LeaderboardPage';
import { MissionsPage } from '@/features/missions/MissionsPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { QuestsPage } from '@/features/quests/QuestsPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { VaultPage } from '@/features/vault/VaultPage';
import { AppShell } from './layouts/AppShell';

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

export const routes: RouteObject[] = [
  { path: '/', element: <LandingPage /> },
  { path: '/auth', element: <PlaceholderScreen title="Sign In & Claim" srs="FR-LND-05" /> },
  { path: '/auth/callback', element: <PlaceholderScreen title="Auth Callback" srs="8.3" /> },
  { path: '/play/:sessionId', element: <ArenaPage /> },
  { path: '/checkout/return', element: <PlaceholderScreen title="Confirming Payment" srs="7.3" /> },
  {
    path: '/c/:ghostCode',
    element: <PlaceholderScreen title="Challenge a Friend" srs="FR-VSA-06" />,
  },
  {
    element: <AppShell />,
    children: [
      { path: '/quests', element: <QuestsPage /> },
      {
        path: '/quests/:questSlug',
        element: <ModeHubPage />,
      },
      {
        path: '/quests/:questSlug/missions',
        element: <MissionsPage />,
      },
      {
        path: '/quests/:questSlug/leaderboard',
        element: <LeaderboardPage />,
      },
      {
        path: '/quests/:questSlug/vault',
        element: <VaultPage />,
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
        element: <ProfilePage />,
      },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/shop', element: <PlaceholderScreen title="Tactical Shop" srs="FR-SHP-01" /> },
      {
        path: '/legal',
        element: <PlaceholderScreen title="About, Attributions & Privacy" srs="11.2" />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes);
