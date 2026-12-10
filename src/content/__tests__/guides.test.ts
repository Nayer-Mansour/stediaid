import { findGuide, GUIDES } from '../guides';

describe('guide content', () => {
  it('has unique guide ids', () => {
    const ids = GUIDES.map((guide) => guide.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(GUIDES.map((guide) => [guide.title, guide]))(
    '%s has steps and at least one source',
    (_title, guide) => {
      expect(guide.steps.length).toBeGreaterThan(0);
      expect(guide.sources.length).toBeGreaterThan(0);
      for (const source of guide.sources) {
        expect(source.url).toMatch(/^https:\/\//);
      }
    },
  );

  it('only links to guides that exist', () => {
    for (const guide of GUIDES) {
      for (const alert of guide.alerts) {
        if (alert.linkTo) {
          expect(findGuide(alert.linkTo.guide)).toBeDefined();
        }
      }
    }
  });

  it('credits a source for every licensed image', () => {
    for (const guide of GUIDES) {
      for (const credit of guide.imageCredits) {
        if (credit.licence) {
          expect(credit.url).toBeDefined();
          expect(credit.licenceUrl).toBeDefined();
        }
      }
    }
  });
});

describe('findGuide', () => {
  it('finds a guide by id', () => {
    expect(findGuide('cpr')?.title).toBe('CPR');
  });

  it('returns undefined for an unknown or missing id', () => {
    expect(findGuide('not-a-guide')).toBeUndefined();
    expect(findGuide(undefined)).toBeUndefined();
  });
});
