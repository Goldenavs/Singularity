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
});
