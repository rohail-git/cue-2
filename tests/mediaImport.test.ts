import { describe, it, expect } from 'vitest';
import { classifyImdbRow, normalizeImportTitle } from '../src/utils/mediaImport';

describe('Media Import & Classification', () => {
  it('normalizes titles correctly', () => {
    expect(normalizeImportTitle('Dragon Ball Z!')).toBe('dragon ball z');
  });

  it('classifies anime rows correctly from IMDb type and genres', () => {
    const res = classifyImdbRow('TV Series', 'Bleach', ['Animation', 'Action', 'Adventure']);
    expect(res).toEqual({ kind: 'show', mediaType: 'anime' });
  });

  it('classifies standard tv series correctly', () => {
    const res = classifyImdbRow('TV Series', 'Breaking Bad', ['Crime', 'Drama']);
    expect(res).toEqual({ kind: 'show', mediaType: 'tv' });
  });
});
