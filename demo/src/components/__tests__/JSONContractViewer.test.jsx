import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import JSONContractViewer from '../JSONContractViewer';

describe('JSONContractViewer', () => {
  const mockContract = {
    stage: 'Planning',
    agent: 'author',
    input: { topic: 'Machine Learning' },
    output: { pages: 15, citations: 32 },
    timestamp: '2025-01-01T00:00:00.000Z'
  };

  it('renders empty state when no contract provided', () => {
    render(<JSONContractViewer contract={null} title="Test Output" />);

    expect(screen.getByText(/No output yet/i)).toBeInTheDocument();
  });

  it('renders contract when provided', () => {
    render(<JSONContractViewer contract={mockContract} title="Test Output" />);

    expect(screen.queryByText(/No output yet/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Test Output/i)).toBeInTheDocument();
  });

  it('displays JSON content in pre element', () => {
    const { container } = render(<JSONContractViewer contract={mockContract} />);

    const preElement = container.querySelector('pre');
    expect(preElement).toBeInTheDocument();
    expect(preElement).toHaveClass('text-green-400', 'font-mono');
  });

  it('shows expand/collapse button', () => {
    render(<JSONContractViewer contract={mockContract} />);

    expect(screen.getByRole('button', { name: /Expand/i })).toBeInTheDocument();
  });

  it('toggles between expanded and collapsed states', async () => {
    const user = userEvent.setup();
    render(<JSONContractViewer contract={mockContract} />);

    const button = screen.getByRole('button', { name: /Expand/i });
    await user.click(button);

    expect(screen.getByRole('button', { name: /Collapse/i })).toBeInTheDocument();

    await user.click(button);

    expect(screen.getByRole('button', { name: /Expand/i })).toBeInTheDocument();
  });

  it('truncates JSON when collapsed', () => {
    const { container } = render(<JSONContractViewer contract={mockContract} />);

    const preElement = container.querySelector('pre');
    expect(preElement?.textContent).toContain('...');
  });

  it('shows full JSON when expanded', async () => {
    const user = userEvent.setup();
    const { container } = render(<JSONContractViewer contract={mockContract} />);

    const button = screen.getByRole('button', { name: /Expand/i });
    await user.click(button);

    const preElement = container.querySelector('pre');
    const fullJSON = JSON.stringify(mockContract, null, 2);
    expect(preElement?.textContent).toBe(fullJSON);
  });

  it('displays format information', () => {
    render(<JSONContractViewer contract={mockContract} />);

    expect(screen.getByText(/Format: JSON/i)).toBeInTheDocument();
  });

  it('displays size information', () => {
    render(<JSONContractViewer contract={mockContract} />);

    expect(screen.getByText(/Size:/i)).toBeInTheDocument();
    expect(screen.getByText(/bytes/i)).toBeInTheDocument();
  });

  it('displays agent name when present in contract', () => {
    render(<JSONContractViewer contract={mockContract} />);

    expect(screen.getByText(/Agent: author/i)).toBeInTheDocument();
  });

  it('does not display agent name when not present', () => {
    const contractWithoutAgent = { data: 'test' };
    render(<JSONContractViewer contract={contractWithoutAgent} />);

    expect(screen.queryByText(/Agent:/i)).not.toBeInTheDocument();
  });

  it('uses custom title when provided', () => {
    render(<JSONContractViewer contract={mockContract} title="Custom Title" />);

    expect(screen.getByText('Custom Title')).toBeInTheDocument();
  });

  it('uses default title when not provided', () => {
    render(<JSONContractViewer contract={mockContract} />);

    expect(screen.getByText('Agent Output')).toBeInTheDocument();
  });

  it('handles empty contract object', () => {
    render(<JSONContractViewer contract={{}} />);

    expect(screen.getByText(/Format: JSON/i)).toBeInTheDocument();
  });

  it('handles large contract objects', () => {
    const largeContract = {
      data: Array(100).fill({ value: 'test data with many fields' })
    };

    expect(() => {
      render(<JSONContractViewer contract={largeContract} />);
    }).not.toThrow();
  });

  it('applies correct styling to container', () => {
    const { container } = render(<JSONContractViewer contract={mockContract} />);

    const wrapper = container.querySelector('.bg-white.rounded-lg.border-2');
    expect(wrapper).toBeInTheDocument();
  });

  it('applies correct styling to JSON display area', () => {
    const { container } = render(<JSONContractViewer contract={mockContract} />);

    const jsonArea = container.querySelector('.bg-gray-900.rounded-lg');
    expect(jsonArea).toBeInTheDocument();
  });
});
