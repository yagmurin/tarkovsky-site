import { NAV_ITEMS, type PageId } from '../data/tarkovskyData';
import { getSiteContent } from '../data/translations';
import { type Language } from './language';

const HASH_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  '/': 'home',
  'ana-sayfa': 'home',
  '/ana-sayfa': 'home',
  hakkinda: 'about',
  '/hakkinda': 'about',
  calismalar: 'works',
  '/calismalar': 'works',
  'zaman-cizelgesi': 'timeline',
  '/zaman-cizelgesi': 'timeline',
  kaynakca: 'bibliography',
  '/kaynakca': 'bibliography',
};

export function parseRouteFromHash(rawHash: string): PageId {
  const cleaned = rawHash.replace(/^#/, '').trim().toLowerCase().replace(/\/+$/, '');
  return HASH_TO_PAGE[cleaned] ?? 'home';
}

export function getHashForPage(page: PageId): string {
  const match = NAV_ITEMS.find((item) => item.id === page);
  return match ? match.hash : '#/';
}

export function getDocumentTitle(page: PageId, language: Language = 'tr'): string {
  const content = getSiteContent(language);
  if (page === 'home') {
    return `${content.home.name} — ${content.home.title}`;
  }
  const match = content.navItems.find((item) => item.id === page);
  return match ? `${match.label} — ${content.home.name}` : content.home.name;
}
