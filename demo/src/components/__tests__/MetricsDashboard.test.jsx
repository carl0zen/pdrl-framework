import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MetricsDashboard from '../MetricsDashboard';

describe('MetricsDashboard', () => {
  const mockMetrics = {
    citationsVerified: '32/32',
    citationRate: '100%',
    qualityGatesPassed: '6/6',
    gatePassRate: '100%',
    finalScore: '92/100',
    timeSaved: '60%',
    realWorldTime: '4.2 weeks',
    manualTime: '12 weeks'
  };

  it('renders all metrics correctly', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15000} />);

    expect(screen.getByText('32/32')).toBeInTheDocument();
    // Check for citation rate and gate pass rate (they include "100%" in subtext)
    expect(screen.getByText(/100% accuracy/i)).toBeInTheDocument();
    expect(screen.getByText(/100% pass rate/i)).toBeInTheDocument();
    expect(screen.getByText('6/6')).toBeInTheDocument();
    expect(screen.getByText('92/100')).toBeInTheDocument();
  });

  it('displays citation verification metrics', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15000} />);

    expect(screen.getByText(/citations verified/i)).toBeInTheDocument();
    expect(screen.getByText('32/32')).toBeInTheDocument();
  });

  it('displays quality gate metrics', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15000} />);

    expect(screen.getByText(/quality gates/i)).toBeInTheDocument();
    expect(screen.getByText('6/6')).toBeInTheDocument();
  });

  it('displays final score when available', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15000} />);

    expect(screen.getByText(/final score/i)).toBeInTheDocument();
    expect(screen.getByText('92/100')).toBeInTheDocument();
  });

  it('displays time saved metrics when available', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15000} />);

    expect(screen.getByText(/time saved/i)).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('formats elapsed time correctly', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={15430} />);

    // Time is formatted as M:SS, so 15430ms = 15 seconds = 0:15
    expect(screen.getByText(/0:15/i)).toBeInTheDocument();
  });

  it('handles zero elapsed time', () => {
    render(<MetricsDashboard metrics={mockMetrics} elapsedTime={0} />);

    // Time is formatted as M:SS, so 0ms = 0:00
    expect(screen.getByText(/0:00/i)).toBeInTheDocument();
  });

  it('renders with partial metrics', () => {
    const partialMetrics = {
      citationsVerified: '0/32',
      citationRate: '0%',
      qualityGatesPassed: '0/6',
      gatePassRate: '0%',
      finalScore: '--',
      timeSaved: null,
      realWorldTime: null,
      manualTime: null
    };

    render(<MetricsDashboard metrics={partialMetrics} elapsedTime={5000} />);

    expect(screen.getByText('0/32')).toBeInTheDocument();
    expect(screen.getByText('0/6')).toBeInTheDocument();
    expect(screen.getByText('--')).toBeInTheDocument();
  });
});
