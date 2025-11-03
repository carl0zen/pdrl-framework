import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import CitationPanel from '../CitationPanel';

describe('CitationPanel', () => {
  const mockCitations = [
    {
      id: 1,
      text: 'Attention Is All You Need',
      doi: '10.48550/arXiv.1706.03762',
      status: 'verified'
    },
    {
      id: 2,
      text: 'BERT: Pre-training of Deep Bidirectional Transformers',
      doi: '10.48550/arXiv.1810.04805',
      status: 'pending'
    },
    {
      id: 3,
      text: 'GPT-3: Language Models are Few-Shot Learners',
      doi: '10.48550/arXiv.2005.14165',
      status: 'verifying'
    }
  ];

  it('renders citation panel title', () => {
    render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(screen.getByText(/citation verification/i)).toBeInTheDocument();
  });

  it('displays total citation count', () => {
    render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(screen.getByText(/32/)).toBeInTheDocument();
  });

  it('renders all citations', () => {
    render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(screen.getByText(/Attention Is All You Need/i)).toBeInTheDocument();
    expect(screen.getByText(/BERT/i)).toBeInTheDocument();
    expect(screen.getByText(/GPT-3/i)).toBeInTheDocument();
  });

  it('displays DOI information', () => {
    render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(screen.getByText(/DOI: 10\.48550\/arXiv\.1706\.03762/)).toBeInTheDocument();
  });

  it('shows verified citation styling', () => {
    const { container } = render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(container.querySelector('.border-green-300')).toBeInTheDocument();
    expect(container.querySelector('.bg-green-50')).toBeInTheDocument();
  });

  it('shows pending citation styling', () => {
    const { container } = render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    expect(container.querySelector('.border-gray-300')).toBeInTheDocument();
  });

  it('shows verifying citation with spinner', () => {
    const { container } = render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={true}
      />
    );

    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  it('handles empty citations array', () => {
    render(
      <CitationPanel
        citations={[]}
        totalCitations={0}
        isActive={false}
      />
    );

    expect(screen.getByText(/citation verification/i)).toBeInTheDocument();
  });

  it('shows correct verified count', () => {
    render(
      <CitationPanel
        citations={mockCitations}
        totalCitations={32}
        isActive={false}
      />
    );

    // Only 1 citation is verified in mock data
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('/ 32 verified')).toBeInTheDocument();
  });
});
