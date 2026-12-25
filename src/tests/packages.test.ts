import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createPackage,
  formatPackageTitle,
  packages
} from '../data/packages.ts';

test('contains all 40 packages with sequential ids', () => {
  assert.equal(packages.length, 40);
  assert.equal(packages[0].id, '001');
  assert.equal(packages[39].id, '040');
  assert.equal(new Set(packages.map((item) => item.id)).size, 40);
  assert.equal(new Set(packages.map((item) => item.title)).size, 40);
});

test('every package points to its npm page and local image', () => {
  for (const item of packages) {
    assert.equal(item.href, `https://www.npmjs.com/package/${item.title}`);
    assert.equal(item.imageSrc, `/assets/${item.title}.avif`);
  }
});

test('formatPackageTitle renders readable labels with acronyms', () => {
  assert.equal(formatPackageTitle('astro-splash-hero'), 'Astro Splash Hero');
  assert.equal(formatPackageTitle('gallery-3d'), 'Gallery 3D');
  assert.equal(formatPackageTitle('simple-cube-chess-movement'), 'Simple Cube Chess Movement');
});

test('createPackage formats zero-padded ids', () => {
  assert.deepEqual(createPackage('new-effect', 40), {
    id: '041',
    title: 'new-effect',
    imageSrc: '/assets/new-effect.avif',
    href: 'https://www.npmjs.com/package/new-effect'
  });
});
