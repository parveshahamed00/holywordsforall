import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { QuoteCard } from './components/QuoteCard';
import { validateAndNormalizeDataset } from './utils/dataLoader';

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('renders header, all 12 traditions, and exact footer sentence immediately', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'HolyWordsForAll' })).toBeInTheDocument();
    expect(screen.getByText('Wisdom from sacred texts around the world.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /explore new quotes/i })).toBeInTheDocument();
    expect(screen.getByText(/Made with love ❤️ for all mankind by/i)).toBeInTheDocument();
    const authorLink = screen.getByRole('link', { name: 'Parvesh' });
    expect(authorLink).toHaveAttribute('href', 'mailto:parveshahamed00@gmail.com');

    const { traditions } = validateAndNormalizeDataset();
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(12);

    for (const tradition of traditions) {
      expect(screen.getByRole('heading', { level: 2, name: tradition.name })).toBeInTheDocument();
    }
  });

  it('updates all 12 cards without page reload when clicking Explore New Quotes and avoids repeats', () => {
    render(<App />);

    const initialStored = JSON.parse(window.localStorage.getItem('holywordsforall:last-quotes:v1') ?? '{}') as Record<
      string,
      string
    >;
    expect(Object.keys(initialStored)).toHaveLength(12);

    const button = screen.getByRole('button', { name: /explore new quotes/i });
    fireEvent.click(button);

    const nextStored = JSON.parse(window.localStorage.getItem('holywordsforall:last-quotes:v1') ?? '{}') as Record<
      string,
      string
    >;
    expect(Object.keys(nextStored)).toHaveLength(12);

    for (const traditionId of Object.keys(initialStored)) {
      expect(nextStored[traditionId]).not.toBe(initialStored[traditionId]);
    }
  });

  it('works seamlessly when localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Blocked');
    });

    render(<App />);

    expect(screen.getAllByRole('article')).toHaveLength(12);
    fireEvent.click(screen.getByRole('button', { name: /explore new quotes/i }));
    expect(screen.getAllByRole('article')).toHaveLength(12);
  });

  it('handles 150-char vs 151-char Read more boundary and missing optional fields cleanly', () => {
    const { traditions } = validateAndNormalizeDataset();
    const taoism = traditions.find((t) => t.id === 'taoism')!;
    const exact150Quote = taoism.quotes.find((q) => q.text.length === 150)!;
    const longQuote = taoism.quotes.find((q) => q.text.length > 150)!;

    const { rerender } = render(<QuoteCard tradition={taoism} quote={exact150Quote} />);
    expect(screen.queryByRole('button', { name: /read more/i })).not.toBeInTheDocument();

    rerender(
      <QuoteCard
        tradition={taoism}
        quote={{ ...longQuote, translation: undefined, source_url: undefined }}
      />,
    );

    const card = screen.getByRole('article');
    const readMoreBtn = within(card).getByRole('button', { name: /^read more$/i });
    expect(readMoreBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(readMoreBtn);
    const readLessBtn = within(card).getByRole('button', { name: /^read less$/i });
    expect(readLessBtn).toHaveAttribute('aria-expanded', 'true');
    expect(card.querySelector('blockquote p')?.textContent).toBe(longQuote.text);

    fireEvent.click(readLessBtn);
    expect(within(card).getByRole('button', { name: /^read more$/i })).toHaveAttribute('aria-expanded', 'false');
  });

  it('allows normal text selection and copying without showing a View Dataset link in the header', () => {
    render(<App />);

    expect(screen.queryByRole('link', { name: /view dataset/i })).not.toBeInTheDocument();

    const card = screen.getAllByRole('article')[0];
    const quoteParagraph = card.querySelector('blockquote p') as HTMLElement;
    expect(card.className).not.toContain('protected-surface');

    const contextEvent = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    quoteParagraph.dispatchEvent(contextEvent);
    expect(contextEvent.defaultPrevented).toBe(false);

    const copyEvent = new Event('copy', { bubbles: true, cancelable: true });
    quoteParagraph.dispatchEvent(copyEvent);
    expect(copyEvent.defaultPrevented).toBe(false);

    const keyCopyEvent = new KeyboardEvent('keydown', {
      key: 'c',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    quoteParagraph.dispatchEvent(keyCopyEvent);
    expect(keyCopyEvent.defaultPrevented).toBe(false);
  });
});
