import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SplashScreen } from './SplashScreen';

describe('SplashScreen', () => {
  it('renders the Singularity wordmark and skips on click', async () => {
    render(<SplashScreen />);

    const dialog = screen.getByRole('dialog', { name: /singularity splash screen/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /singularity/i })).toBeInTheDocument();

    fireEvent.click(dialog);
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /singularity splash screen/i }),
      ).not.toBeInTheDocument();
    });
  });
});
