export interface PackageItem {
  id: string;
  title: string;
  imageSrc: string;
  href: string;
}

const NPM_BASE = 'https://www.npmjs.com/package/';

const ACRONYMS: Record<string, string> = {
  '3d': '3D',
  npm: 'NPM',
  svg: 'SVG',
  dom: 'DOM',
  ui: 'UI'
};

export const formatPackageTitle = (title: string): string =>
  title
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map(
      (word) =>
        ACRONYMS[word.toLowerCase()] ??
        `${word.charAt(0).toUpperCase()}${word.slice(1)}`
    )
    .join(' ');

export const createPackage = (title: string, index: number): PackageItem => ({
  id: String(index + 1).padStart(3, '0'),
  title,
  imageSrc: `/assets/${title}.avif`,
  href: `${NPM_BASE}${title}`
});

const packageTitles = [
  'astro-splash-hero',
  'astro-scroll-background-position',
  'mouse-discover-scene',
  'astro-simple-screen-recorder',
  'astro-mouse-smoke-multicolor',
  'astro-multicolor-light-mouse',
  'astro-escarcha-particle',
  'particle-three-sides-to-move',
  'astro-four-sides-particle',
  'blend-particles-soft-light',
  'particle-with-seven-directions',
  'particle-with-nine-directions',
  'spiring-cursor',
  'astro-mouse-stars',
  'background-lines-stritch',
  'text-scroll-animation',
  'astro-tree-background-drawsvg',
  'simple-astro-masonry-layout',
  'pixelated-image-hover',
  'ciclo-terminal-animation',
  'gallery-3d',
  'mousemove-follow-letters',
  'flex-card-hover-effect',
  'globul-cards',
  'slice-image-onclick-effect',
  'slider-clip-path',
  'spin-setting-element',
  'flip-expanding-grid-template-start',
  'simple-cube-chess-movement',
  'background-cyclic-square-orange',
  'background-pentagon-blue',
  'background-hexagon-fuchsia',
  'background-octagono-yellow',
  'background-star-cyan-5',
  'background-invert-triangle-chartreuse',
  'background-trapecio-deeppink',
  'background-rombo-deepskyblue',
  'background-arrow-lightgreen',
  'background-cruz-lightyellow',
  'background-heart'
];

export const packages: PackageItem[] = packageTitles.map(createPackage);
