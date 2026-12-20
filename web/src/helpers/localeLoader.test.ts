import { describe, expect, it } from 'vitest';
import { getLinguiToDayjsLocale } from './localeLoader.ts';

describe('getLinguiToDayjsLocale', () => {
  it('maps French to the French dayjs locale', () => {
    expect(getLinguiToDayjsLocale('fr')).toBe('fr');
  });
});
