import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { DIAGNOSTIC_ITEMS } from '@/data/diagnostic-items';
import { HeroCombatDemo } from './HeroCombatDemo';

describe('HeroCombatDemo', () => {
  it('opens on the calm Singularity hero before the invasion', () => {
    render(
      <MemoryRouter>
        <HeroCombatDemo />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: /singularity/i })).toBeInTheDocument();
    expect(screen.getByText(/reach your singularity\./i)).toBeInTheDocument();
  });

  it('renders clean combat stage with question, clue, and Horizon Sentinel (no Elo/HP/PSAD clutter)', () => {
    render(
      <MemoryRouter>
        <HeroCombatDemo initialPhase="combat" />
      </MemoryRouter>,
    );

    expect(screen.getByText('Horizon Sentinel')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: /horizon sentinel health/i })).toHaveAttribute(
      'aria-valuenow',
      '900',
    );
    expect(screen.getByText(DIAGNOSTIC_ITEMS[0]!.prompt)).toBeInTheDocument();
    expect(screen.getByText(DIAGNOSTIC_ITEMS[0]!.clue)).toBeInTheDocument();
    expect(screen.queryByText(/^PSAD$/i)).not.toBeInTheDocument();
  });

  it('opens the Singularity Portal after 3 correct strikes', async () => {
    render(
      <MemoryRouter>
        <HeroCombatDemo initialPhase="combat" />
      </MemoryRouter>,
    );

    for (let i = 0; i < 3; i += 1) {
      const item = DIAGNOSTIC_ITEMS[i]!;
      const correctChoice = item.choices[item.previewAnswerIndex];
      const btn = await screen.findByRole(
        'button',
        { name: new RegExp(correctChoice, 'i') },
        { timeout: 3000 },
      );
      fireEvent.click(btn);
    }

    expect(
      await screen.findByRole('button', { name: /^enter the singularity$/i }, { timeout: 3500 }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(/^enter the singularity$/i, {}, { timeout: 3500 }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/skip/i)).not.toBeInTheDocument();
  });
});
