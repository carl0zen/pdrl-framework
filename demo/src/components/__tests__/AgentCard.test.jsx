import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AgentCard from '../AgentCard';

describe('AgentCard', () => {
  it('renders agent name and role correctly', () => {
    render(
      <AgentCard
        agentId="author"
        status="idle"
        progress={0}
        currentTask={null}
        output={null}
      />
    );

    expect(screen.getByText(/Author Agent/i)).toBeInTheDocument();
    expect(screen.getByText(/Research Paper Generation/i)).toBeInTheDocument();
  });

  it('displays active status with current task', () => {
    render(
      <AgentCard
        agentId="author"
        status="active"
        progress={50}
        currentTask="Planning"
        output={null}
      />
    );

    // Check for current task display
    expect(screen.getByText(/Planning/i)).toBeInTheDocument();
    expect(screen.getByText(/Current Task:/i)).toBeInTheDocument();
  });

  it('shows progress bar with correct value', () => {
    render(
      <AgentCard
        agentId="author"
        status="active"
        progress={75}
        currentTask="Writing paper"
        output={null}
      />
    );

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuenow', '75');
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });

  it('displays completed status', () => {
    render(
      <AgentCard
        agentId="author"
        status="completed"
        progress={100}
        currentTask="Writing paper"
        output={{ pages: 15, citations: 32 }}
      />
    );

    expect(screen.getByText(/Completed/i)).toBeInTheDocument();
  });

  it('renders all agent types correctly', () => {
    const agents = [
      'author',
      'peer_review_auditor',
      'implementation_builder',
      'implementation_auditor'
    ];

    agents.forEach((agentId) => {
      const { unmount } = render(
        <AgentCard
          agentId={agentId}
          status="idle"
          progress={0}
          currentTask={null}
          output={null}
        />
      );
      unmount();
    });
  });

  it('shows output data when provided', () => {
    const output = {
      pages: 15,
      citations: 32,
      figures: 3
    };

    render(
      <AgentCard
        agentId="author"
        status="completed"
        progress={100}
        currentTask="Writing paper"
        output={output}
      />
    );

    expect(screen.getByText(/15/)).toBeInTheDocument();
    expect(screen.getByText(/32/)).toBeInTheDocument();
  });
});
