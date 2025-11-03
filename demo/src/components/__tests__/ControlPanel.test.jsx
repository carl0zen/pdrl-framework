import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ControlPanel from '../ControlPanel';

describe('ControlPanel', () => {
  it('renders start button when not running', () => {
    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={false}
        isPaused={false}
        isComplete={false}
      />
    );

    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument();
  });

  it('calls onStart when start button clicked', async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();

    render(
      <ControlPanel
        onStart={onStart}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={false}
        isPaused={false}
        isComplete={false}
      />
    );

    await user.click(screen.getByRole('button', { name: /start/i }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('renders pause button when running', () => {
    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={true}
        isPaused={false}
        isComplete={false}
      />
    );

    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument();
  });

  it('calls onPause when pause button clicked', async () => {
    const user = userEvent.setup();
    const onPause = vi.fn();

    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={onPause}
        onReset={vi.fn()}
        isRunning={true}
        isPaused={false}
        isComplete={false}
      />
    );

    await user.click(screen.getByRole('button', { name: /pause/i }));
    expect(onPause).toHaveBeenCalledTimes(1);
  });

  it('renders resume button when paused', () => {
    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={true}
        isPaused={true}
        isComplete={false}
      />
    );

    expect(screen.getByRole('button', { name: /resume/i })).toBeInTheDocument();
  });

  it('calls onReset when reset button clicked', async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={onReset}
        isRunning={false}
        isPaused={false}
        isComplete={true}
      />
    );

    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it('displays completion message when complete', () => {
    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={false}
        isPaused={false}
        isComplete={true}
      />
    );

    expect(screen.getByText(/complete/i)).toBeInTheDocument();
  });

  it('disables start button when running', () => {
    render(
      <ControlPanel
        onStart={vi.fn()}
        onPause={vi.fn()}
        onReset={vi.fn()}
        isRunning={true}
        isPaused={false}
        isComplete={false}
      />
    );

    const startButton = screen.queryByRole('button', { name: /start demo/i });
    expect(startButton).not.toBeInTheDocument();
  });
});
