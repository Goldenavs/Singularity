import { createBrowserRouter, type RouteObject } from 'react-router';
import { ArenaPage } from '@/features/arena/ArenaPage';
import { AuthPage } from '@/features/auth/AuthPage';
import { CheckoutReturnPage } from '@/features/checkout/CheckoutReturnPage';
import { ModeHubPage } from '@/features/hub/ModeHubPage';
import { LandingPage } from '@/features/landing/LandingPage';
import { LeaderboardPage } from '@/features/leaderboard/LeaderboardPage';
import { LegalPage } from '@/features/legal/LegalPage';
import { MissionsPage } from '@/features/missions/MissionsPage';
import { ComingSoonPage } from '@/features/preview/ComingSoonPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { QuestsPage } from '@/features/quests/QuestsPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { VaultPage } from '@/features/vault/VaultPage';
import { VersusPage } from '@/features/versus/VersusPage';
import { AppShell } from './layouts/AppShell';

export const routes: RouteObject[] = [
  { path: '/', element: <LandingPage /> },
  { path: '/auth', element: <AuthPage mode="signin" /> },
  { path: '/auth/callback', element: <AuthPage mode="callback" /> },
  { path: '/play/:sessionId', element: <ArenaPage /> },
  { path: '/checkout/return', element: <CheckoutReturnPage /> },
  { path: '/c/:ghostCode', element: <ComingSoonPage module="challenge" /> },
  {
    element: <AppShell />,
    children: [
      { path: '/quests', element: <QuestsPage /> },
      { path: '/quests/:questSlug', element: <ModeHubPage /> },
      { path: '/quests/:questSlug/missions', element: <MissionsPage /> },
      { path: '/quests/:questSlug/leaderboard', element: <LeaderboardPage /> },
      { path: '/quests/:questSlug/vault', element: <VaultPage /> },
      { path: '/quests/:questSlug/versus', element: <VersusPage /> },
      { path: '/quests/:questSlug/mock', element: <ComingSoonPage module="mock" /> },
      { path: '/quests/:questSlug/snap', element: <ComingSoonPage module="snap" /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/shop', element: <ComingSoonPage module="shop" /> },
      { path: '/legal', element: <LegalPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
