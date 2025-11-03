import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import QualityGate from '../QualityGate';

describe('QualityGate', () => {
  const mockGate = {
    id: 1,
    name: 'Plan Approval',
    criteria: ['Research question clarity', 'Methodology soundness', 'Citation plan'],
    threshold: 85
  };

  it('renders gate name correctly', () => {
    render(
      <QualityGate
        gate={mockGate}
        status="pending"
        score={null}
        expanded={false}
      />
    );

    expect(screen.getByText(/Plan Approval/i)).toBeInTheDocument();
  });

  it('displays pending status correctly', () => {
    const { container } = render(
      <QualityGate
        gate={mockGate}
        status="pending"
        score={null}
        expanded={false}
      />
    );

    expect(container.querySelector('.bg-gray-300')).toBeInTheDocument();
    expect(container.querySelector('.border-gray-300')).toBeInTheDocument();
  });

  it('displays checking status correctly', () => {
    const { container } = render(
      <QualityGate
        gate={mockGate}
        status="checking"
        score={null}
        expanded={false}
      />
    );

    expect(container.querySelector('.bg-yellow-400')).toBeInTheDocument();
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('displays pass status with score', () => {
    const { container } = render(
      <QualityGate
        gate={mockGate}
        status="pass"
        score={92}
        expanded={false}
      />
    );

    expect(container.querySelector('.bg-green-500')).toBeInTheDocument();
    expect(screen.getByText('92')).toBeInTheDocument();
    expect(screen.getByText('/ 100')).toBeInTheDocument();
  });

  it('displays fail status with score', () => {
    const { container } = render(
      <QualityGate
        gate={mockGate}
        status="fail"
        score={75}
        expanded={false}
      />
    );

    expect(container.querySelector('.bg-red-500')).toBeInTheDocument();
    expect(screen.getByText('75')).toBeInTheDocument();
    expect(screen.getByText('/ 100')).toBeInTheDocument();
  });

  it('does not show score when pending', () => {
    render(
      <QualityGate
        gate={mockGate}
        status="pending"
        score={null}
        expanded={false}
      />
    );

    expect(screen.queryByText('/ 100')).not.toBeInTheDocument();
  });

  it('displays criteria when expanded', () => {
    render(
      <QualityGate
        gate={mockGate}
        status="pass"
        score={92}
        expanded={true}
      />
    );

    expect(screen.getByText(/Research question clarity/i)).toBeInTheDocument();
    expect(screen.getByText(/Methodology soundness/i)).toBeInTheDocument();
    expect(screen.getByText(/Citation plan/i)).toBeInTheDocument();
  });

  it('applies correct status styling', () => {
    const { container, rerender } = render(
      <QualityGate
        gate={mockGate}
        status="pass"
        score={92}
        expanded={false}
      />
    );

    expect(container.querySelector('.border-green-500')).toBeInTheDocument();
    expect(container.querySelector('.bg-green-50')).toBeInTheDocument();

    rerender(
      <QualityGate
        gate={mockGate}
        status="fail"
        score={75}
        expanded={false}
      />
    );

    expect(container.querySelector('.border-red-500')).toBeInTheDocument();
    expect(container.querySelector('.bg-red-50')).toBeInTheDocument();
  });
});
