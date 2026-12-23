import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { Providers } from './providers';
import { routes } from './router';

describe('App smoke tests', () => {
  it('renders the landing route with the Singularity heading and tagline', () => {
    const memoryRouter = createMemoryRouter(routes, { initialEntries: ['/'] });
    render(
      <Providers>
        <RouterProvider router={memoryRouter} />
      </Providers>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /singularity/i })).toBeInTheDocument();
    expect(screen.getByText(/reach your singularity\./i)).toBeInTheDocument();
  });

  it('renders the CE Mode Hub inside AppShell', () => {
    const memoryRouter = createMemoryRouter(routes, { initialEntries: ['/quests/ce'] });
    render(
      <Providers>
        <RouterProvider router={memoryRouter} />
      </Providers>,
    );

    expect(screen.getByRole('heading', { name: /mode hub/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();
  });

  it.each([
    ['/quests', /quest selection/i],
    ['/quests/ce/missions', /missions & mistakes/i],
    ['/quests/ce/leaderboard', /leaderboards/i],
    ['/quests/ce/vault', /reviewer vault/i],
    ['/profile', /profile & readiness/i],
    ['/settings', /settings/i],
    ['/auth', /sign in & sync/i],
    ['/checkout/return', /confirming entitlements/i],
    ['/legal', /about, attributions & privacy/i],
    ['/quests/ce/versus', /versus arena/i],
  ])('renders %s without runtime errors', (path, headingPattern) => {
    const memoryRouter = createMemoryRouter(routes, { initialEntries: [path] });
    render(
      <Providers>
        <RouterProvider router={memoryRouter} />
      </Providers>,
    );
    expect(screen.getByRole('heading', { level: 1, name: headingPattern })).toBeInTheDocument();
  });
});
