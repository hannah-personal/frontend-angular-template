const LOOSE_MIN_LENGTH = 3;

export function normalizeSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase();
}

export function searchTerms(query: string): string[] {
  return normalizeSearch(query).split(/\s+/).filter(Boolean);
}

function looselyContains(text: string, term: string): boolean {
  let found = 0;
  for (const char of text) {
    if (char === term[found]) found++;
    if (found === term.length) return true;
  }
  return false;
}

export function matchesSearch(cells: readonly string[], terms: readonly string[]): boolean {
  return terms.every((term) =>
    cells.some(
      (cell) =>
        cell.includes(term) || (term.length >= LOOSE_MIN_LENGTH && looselyContains(cell, term)),
    ),
  );
}
