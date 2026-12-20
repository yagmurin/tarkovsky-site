import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_CONTENT,
  BIBLIOGRAPHY_ITEMS,
  HOME_CONTENT,
  NAV_ITEMS,
  TIMELINE_ITEMS,
  WORKS_ITEMS,
} from '../data/tarkovskyData';
import { getSiteContent } from '../data/translations';
import {
  getDocumentTitle,
  getHashForPage,
  parseRouteFromHash,
} from './navigation';
import { parseStoredLanguage } from './language';
import {
  generateSeamlessRainSamples,
  RAIN_FADE_IN_SECONDS,
  RAIN_FADE_OUT_SECONDS,
  RAIN_TARGET_GAIN,
} from './rainAudio';
import { parseItalicSegments } from './richText';
import { getNextTheme, parseStoredTheme } from './theme';

test('rain noise generator produces bounded, non-silent stereo-ready samples with smooth fades', () => {
  const left = generateSeamlessRainSamples(4096, 1972);
  const right = generateSeamlessRainSamples(4096, 1979);

  assert.equal(left.length, 4096);
  assert.equal(right.length, 4096);
  assert.ok(RAIN_TARGET_GAIN > 0 && RAIN_TARGET_GAIN <= 0.25);
  assert.ok(RAIN_FADE_IN_SECONDS >= 1);
  assert.ok(RAIN_FADE_OUT_SECONDS >= 1);

  let energy = 0;
  let diff = 0;
  for (let i = 0; i < left.length; i++) {
    assert.ok(left[i] >= -1 && left[i] <= 1);
    energy += Math.abs(left[i]);
    diff += Math.abs(left[i] - right[i]);
  }
  assert.ok(energy > 10, 'rain buffer should have non-zero audio energy');
  assert.ok(diff > 10, 'left and right channels should be decorrelated stereo');
});

test('hash routing resolves all five pages and falls back to home', () => {
  assert.equal(parseRouteFromHash(''), 'home');
  assert.equal(parseRouteFromHash('#/'), 'home');
  assert.equal(parseRouteFromHash('#/hakkinda'), 'about');
  assert.equal(parseRouteFromHash('#hakkinda'), 'about');
  assert.equal(parseRouteFromHash('#/calismalar'), 'works');
  assert.equal(parseRouteFromHash('#/zaman-cizelgesi'), 'timeline');
  assert.equal(parseRouteFromHash('#/kaynakca'), 'bibliography');
  assert.equal(parseRouteFromHash('#/bilinmeyen'), 'home');

  assert.equal(getHashForPage('home'), '#/');
  assert.equal(getHashForPage('works'), '#/calismalar');
  assert.equal(getDocumentTitle('home', 'tr'), 'Andrei Tarkovsky — Sinemanın Şairi');
  assert.equal(getDocumentTitle('about', 'tr'), 'Hakkında — Andrei Tarkovsky');
  assert.equal(getDocumentTitle('home', 'en'), 'Andrei Tarkovsky — Poet of Cinema');
  assert.equal(getDocumentTitle('bibliography', 'en'), 'Bibliography — Andrei Tarkovsky');
});

test('theme and language helpers parse stored values safely and toggle cleanly', () => {
  assert.equal(parseStoredTheme('dark'), 'dark');
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme(null), 'light');
  assert.equal(parseStoredTheme(undefined), 'light');
  assert.equal(parseStoredTheme('invalid'), 'light');

  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');

  assert.equal(parseStoredLanguage('en'), 'en');
  assert.equal(parseStoredLanguage('tr'), 'tr');
  assert.equal(parseStoredLanguage(null), 'tr');
  assert.equal(parseStoredLanguage('fr'), 'tr');
});

test('parseItalicSegments preserves text verbatim and isolates italic spans', () => {
  const sample =
    "İlk uzun metrajlı filmi *İvan'ın Çocukluğu* (*Ivanovo detstvo*) gösterime girdi.";
  const segments = parseItalicSegments(sample);

  assert.deepEqual(segments, [
    { text: 'İlk uzun metrajlı filmi ', italic: false },
    { text: "İvan'ın Çocukluğu", italic: true },
    { text: ' (', italic: false },
    { text: 'Ivanovo detstvo', italic: true },
    { text: ') gösterime girdi.', italic: false },
  ]);

  const reconstructed = segments.map((s) => s.text).join('');
  assert.equal(reconstructed, sample.replace(/\*/g, ''));
});

test('site content matches exact requested pages, image paths, timeline, links, and EN parity', () => {
  const tr = getSiteContent('tr');
  const en = getSiteContent('en');

  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Ana Sayfa', 'Hakkında', 'Çalışmalar', 'Zaman Çizelgesi', 'Kaynakça'],
  );
  assert.deepEqual(
    en.navItems.map((item) => item.label),
    ['Home', 'About', 'Works', 'Timeline', 'Bibliography'],
  );
  assert.deepEqual(
    en.navItems.map((item) => item.hash),
    tr.navItems.map((item) => item.hash),
  );

  assert.equal(HOME_CONTENT.logoSrc, '/tarkovsky-site/logo.webp');
  assert.equal(HOME_CONTENT.coverImageSrc, '/tarkovsky-site/kapak.webp');
  assert.equal(ABOUT_CONTENT.portraitSrc, '/tarkovsky-site/portre.webp');
  assert.equal(ABOUT_CONTENT.paragraphs.length, 3);
  assert.equal(en.about.paragraphs.length, 3);

  assert.deepEqual(
    WORKS_ITEMS.map((work) => work.imageSrc),
    [
      '/tarkovsky-site/ivan.webp',
      '/tarkovsky-site/andrei.webp',
      '/tarkovsky-site/solaris.webp',
      '/tarkovsky-site/ayna.webp',
      '/tarkovsky-site/stalker.webp',
      '/tarkovsky-site/nostalghia.webp',
      '/tarkovsky-site/kurban.webp',
      '/tarkovsky-site/muhurlenmis.webp',
    ],
  );
  assert.deepEqual(
    en.works.map((work) => work.imageSrc),
    tr.works.map((work) => work.imageSrc),
  );

  assert.deepEqual(
    TIMELINE_ITEMS.map((entry) => entry.year),
    [
      '1932',
      '1954',
      '1962',
      '1966',
      '1972',
      '1975',
      '1979',
      '1983',
      '1984',
      '1985',
      '1986',
    ],
  );
  assert.deepEqual(
    en.timeline.map((entry) => entry.year),
    tr.timeline.map((entry) => entry.year),
  );

  assert.equal(BIBLIOGRAPHY_ITEMS.length, 7);
  assert.equal(en.bibliography.length, 7);
  const trLinks = BIBLIOGRAPHY_ITEMS.flatMap((entry) =>
    entry.parts.filter((part) => part.type === 'link').map((p) => p.href),
  );
  const enLinks = en.bibliography.flatMap((entry) =>
    entry.parts.filter((part) => part.type === 'link').map((p) => p.href),
  );
  assert.equal(trLinks.length, 4);
  assert.deepEqual(enLinks, trLinks);
  for (const href of trLinks) {
    assert.ok(href.startsWith('https://'));
  }
});
