import { Bookmark, Calculator, Search, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { MathText } from '@/components/math/MathText';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { VAULT_CARDS, type SubjectCode } from '@/data/cele-mock';

const SUBJECT_FILTERS: ('ALL' | SubjectCode)[] = ['ALL', 'PSAD', 'AMSTHC', 'HGE'];

export function VaultPage() {
  const [subject, setSubject] = useState<'ALL' | SubjectCode>('ALL');
  const [query, setQuery] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const card of VAULT_CARDS) {
      if (card.defaultBookmarked) initial[card.id] = true;
    }
    return initial;
  });

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VAULT_CARDS.filter((card) => {
      if (subject !== 'ALL' && card.subject !== subject) return false;
      if (bookmarkedOnly && !bookmarks[card.id]) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.topic.toLowerCase().includes(q) ||
        card.variables.toLowerCase().includes(q)
      );
    });
  }, [subject, query, bookmarkedOnly, bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      <header>
        <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
          CELE Formula &amp; CalcTech Reference
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
          <GlitchText as="span" variant="heading" text="Reviewer Vault" />
        </h1>
      </header>

      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {SUBJECT_FILTERS.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setSubject(code)}
              aria-pressed={subject === code}
              className={[
                'clip-chamfer-sm min-h-10 cursor-pointer border px-3.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                subject === code
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line bg-surface/85 text-muted hover:border-accent hover:text-text',
              ].join(' ')}
            >
              {code}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setBookmarkedOnly((b) => !b)}
            aria-pressed={bookmarkedOnly}
            className={[
              'clip-chamfer-sm inline-flex min-h-10 cursor-pointer items-center gap-1.5 border px-3.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
              bookmarkedOnly
                ? 'border-primary bg-primary/15 text-primary-text'
                : 'border-line bg-surface/85 text-muted hover:border-primary hover:text-text',
            ].join(' ')}
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Saved</span>
          </button>
        </div>

        <label className="relative block w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulas, topics, variables..."
            className="clip-chamfer-sm min-h-11 w-full border border-line bg-surface/85 pl-10 pr-4 text-base text-text placeholder:text-dim focus:border-accent focus:outline-none sm:text-sm"
          />
        </label>
      </div>

      {/* Formula Cards Grid */}
      {filteredCards.length === 0 ? (
        <HudCard>
          <p className="py-6 text-center text-sm text-muted">
            No formulas matched your current filter. Clear search or switch subject chips.
          </p>
        </HudCard>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredCards.map((card) => {
            const isSaved = Boolean(bookmarks[card.id]);
            return (
              <HudCard key={card.id} interactive reticles className="h-full">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="clip-chamfer-sm bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent-text">
                          {card.subject}
                        </span>
                        <span className="font-hud text-xs font-semibold uppercase tracking-wider text-dim">
                          {card.topic}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(card.id)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark formula'}
                        aria-pressed={isSaved}
                        className={[
                          'clip-chamfer-sm flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border transition-colors',
                          isSaved
                            ? 'border-primary bg-primary/15 text-primary-text'
                            : 'border-line bg-surface-2 text-dim hover:text-text',
                        ].join(' ')}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <h2 className="font-display text-base font-extrabold uppercase tracking-[0.04em] text-text">
                      {card.title}
                    </h2>

                    <div className="border border-line bg-surface-2 px-4 py-3 text-center">
                      <MathText latex={card.formula} displayMode />
                    </div>

                    <p className="text-xs leading-relaxed text-muted">{card.variables}</p>
                  </div>

                  <div className="flex items-start gap-2 border-t border-line/60 pt-3 text-xs text-muted">
                    <Calculator
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-text"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-hud uppercase tracking-wider text-primary-text">
                        CalcTech:{' '}
                      </strong>
                      {card.calcTip}
                    </span>
                  </div>
                </div>
              </HudCard>
            );
          })}
        </div>
      )}

      {/* Copyright & Takedown Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4 text-xs text-dim">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-accent-text" aria-hidden="true" />
          Original reference derivations authored for independent CELE review.
        </span>
        <Link
          to="/legal"
          className="font-hud font-semibold uppercase tracking-wider text-muted hover:text-accent-text"
        >
          Copyright &amp; Takedown Policy →
        </Link>
      </footer>
    </div>
  );
}
