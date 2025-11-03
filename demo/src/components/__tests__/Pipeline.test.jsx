import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Pipeline from '../Pipeline';
import { stages } from '../../data/demoScenario';

describe('Pipeline', () => {
  it('renders pipeline title', () => {
    render(<Pipeline currentStage={0} stages={stages} />);

    expect(screen.getByText(/PDRL Pipeline/i)).toBeInTheDocument();
  });

  it('renders all stage circles', () => {
    const { container } = render(<Pipeline currentStage={0} stages={stages} />);

    const stageCircles = container.querySelectorAll('.rounded-full.w-16.h-16');
    expect(stageCircles).toHaveLength(stages.length);
  });

  it('shows first stage as active when currentStage is 0', () => {
    const { container } = render(<Pipeline currentStage={0} stages={stages} />);

    const activeStage = container.querySelector('.animate-pulse');
    expect(activeStage).toBeInTheDocument();
    expect(screen.getByText(/In Progress/i)).toBeInTheDocument();
  });

  it('shows completed stages with checkmarks', () => {
    render(<Pipeline currentStage={2} stages={stages} />);

    // Stages 0 and 1 should be completed (showing checkmarks)
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks.length).toBeGreaterThanOrEqual(2);
  });

  it('applies correct styling for completed stages', () => {
    const { container } = render(<Pipeline currentStage={2} stages={stages} />);

    const completedStages = container.querySelectorAll('.bg-green-500');
    expect(completedStages.length).toBeGreaterThan(0);
  });

  it('applies correct styling for active stage', () => {
    const { container } = render(<Pipeline currentStage={1} stages={stages} />);

    const activeStage = container.querySelector('.bg-blue-500.animate-pulse');
    expect(activeStage).toBeInTheDocument();
  });

  it('applies correct styling for pending stages', () => {
    const { container } = render(<Pipeline currentStage={0} stages={stages} />);

    const pendingStages = container.querySelectorAll('.bg-gray-300.text-gray-600');
    expect(pendingStages.length).toBeGreaterThan(0);
  });

  it('displays stage numbers for non-completed stages', () => {
    render(<Pipeline currentStage={0} stages={stages} />);

    // Should show stage numbers 1, 2, 3, etc. for non-completed stages
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('displays stage names', () => {
    render(<Pipeline currentStage={0} stages={stages} />);

    // Should display PDRL cycle names (may have duplicates due to wrapping)
    const planElements = screen.getAllByText('Plan');
    expect(planElements.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Do')).toBeInTheDocument();
    expect(screen.getByText('Review')).toBeInTheDocument();
  });

  it('displays connector arrows between stages', () => {
    const { container } = render(<Pipeline currentStage={0} stages={stages} />);

    // Should have connectors between stages
    const connectors = container.querySelectorAll('[style*="width: 60px"]');
    expect(connectors.length).toBe(stages.length - 1);
  });

  it('colors connectors correctly based on progress', () => {
    const { container } = render(<Pipeline currentStage={2} stages={stages} />);

    // Connectors before current stage should be green
    const greenConnectors = container.querySelectorAll('.bg-green-500');
    expect(greenConnectors.length).toBeGreaterThan(0);
  });

  it('handles empty stages array', () => {
    expect(() => {
      render(<Pipeline currentStage={0} stages={[]} />);
    }).not.toThrow();
  });

  it('handles negative currentStage', () => {
    render(<Pipeline currentStage={-1} stages={stages} />);

    // All stages should be pending
    const { container } = render(<Pipeline currentStage={-1} stages={stages} />);
    const pendingStages = container.querySelectorAll('.bg-gray-300.text-gray-600');
    expect(pendingStages.length).toBeGreaterThan(0);
  });

  it('handles currentStage beyond stages length', () => {
    render(<Pipeline currentStage={100} stages={stages} />);

    // All stages should be completed
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks).toHaveLength(stages.length);
  });
});
