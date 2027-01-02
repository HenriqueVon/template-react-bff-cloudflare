import { Layers, LayoutDashboard } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { sectionOf, type NavItem } from './nav-items';

const ITEMS: NavItem[] = [
  { to: '/', labelKey: 'nav.overview', icon: LayoutDashboard },
  { to: '/things', labelKey: 'nav.more', icon: Layers, also: ['/parts'] },
];

describe('the section of an address', () => {
  it.each(['/things', '/things/abc', '/parts', '/parts/abc'])('should put %s in the section of the things', (path) => {
    expect(sectionOf(path, ITEMS)?.to).toBe('/things');
  });

  it('should match the home page only by its exact address', () => {
    expect(sectionOf('/', ITEMS)?.to).toBe('/');
    expect(sectionOf('/unknown', ITEMS)).toBeUndefined();
  });

  it.each(['/thingsx', '/partsx'])('should not match %s, which only starts with the same letters', (path) => {
    expect(sectionOf(path, ITEMS)).toBeUndefined();
  });
});
