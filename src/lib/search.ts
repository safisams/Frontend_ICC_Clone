/** Matching and ranking for the site search. What can be found is defined in src/data/search.ts. */

export type SearchEntry = {
  title: string;
  /** Kind of result, shown next to the title (e.g. "FAQ"). */
  category: string;
  href: string;
  /** Opens in a new tab. */
  external?: boolean;
  /** Line shown below the title. Also searched. */
  description?: string;
  /** Extra text that is searched but not shown. */
  text?: string;
};

/** Lowercase words without punctuation. Numbers are split from units, so "20mbps" finds "20 Mbps". */
const words = (value: string): string[] =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’]/g, "")
    .match(/\p{N}+|[\p{L}\p{M}]+/gu) ?? [];

const TITLE_WORD = 10;
const TITLE_PREFIX = 6;
const BODY_WORD = 2;
const BODY_PREFIX = 1;

/** Returns a search function. Every word typed must start a word in the entry; title matches come first. */
export function createSearch(entries: SearchEntry[]) {
  const index = entries.map((entry) => ({
    entry,
    title: words(entry.title),
    body: words([entry.category, entry.description, entry.text].filter(Boolean).join(" ")),
  }));

  return (query: string, limit = 20): SearchEntry[] => {
    const terms = words(query);
    if (terms.length === 0) return [];

    const scoreTerm = (term: string, title: string[], body: string[]): number => {
      if (title.includes(term)) return TITLE_WORD;
      if (title.some((word) => word.startsWith(term))) return TITLE_PREFIX;
      if (body.includes(term)) return BODY_WORD;
      if (body.some((word) => word.startsWith(term))) return BODY_PREFIX;
      return 0;
    };

    return index
      .flatMap(({ entry, title, body }) => {
        const scores = terms.map((term) => scoreTerm(term, title, body));
        if (scores.includes(0)) return [];
        // Prefer titles that are little more than the query itself
        const coverage = Math.min(terms.length / Math.max(title.length, 1), 1);
        return [{ entry, score: scores.reduce((sum, score) => sum + score, 0) / terms.length + coverage }];
      })
      .sort((a, b) => b.score - a.score) // stable: ties keep the order of the entries
      .slice(0, limit)
      .map(({ entry }) => entry);
  };
}
