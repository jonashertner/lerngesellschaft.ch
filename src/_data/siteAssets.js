import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Version shared public assets by their contents so preloads and references never drift.
export default () => Object.fromEntries(
  [
    ['styles', 'styles.css'],
    ['legal', 'legal.css'],
    ['nav', 'nav.js'],
    ['heroVideo', 'hero-video.js'],
    ['heroPoster', 'media/hero-poster.jpg'],
    ['societySite', 'society-site.css'],
    ['societyHome', 'society-home.css'],
    ['societyHomeJs', 'society-home.js'],
    ['societyWorldEngine', 'society-world-engine.js'],
    ['societyApproach', 'society-approach.css'],
    ['societyApproachJs', 'society-approach.js'],
    ['societyDiscovery', 'society-discovery.js'],
    ['societyEarthData', 'society-earth-data.js'],
    ['societyAsciiRenderer', 'society-ascii-renderer.js'],
    ['societyAsciiWorld', 'society-ascii-world.js'],
    ['societySocialCard', 'media/society-social-card.png'],
    ['societySocialCardEn', 'media/society-social-card-en.png'],
    ['societyWonderFooterCss', 'society-wonder-footer.css'],
    ['societyWonderFooterJs', 'society-wonder-footer.js'],
    ['societyWonderDayAvif', 'media/society-wonder-day.avif'],
    ['societyWonderDayWebp', 'media/society-wonder-day.webp'],
    ['societyWonderNightAvif', 'media/society-wonder-night.avif'],
    ['societyWonderNightWebp', 'media/society-wonder-night.webp']
  ].map(([key, filename]) => [
    key,
    createHash('sha256')
      .update(readFileSync(new URL(`../assets/${filename}`, import.meta.url)))
      .digest('hex').slice(0, 12)
  ])
);
