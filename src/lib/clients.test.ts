import assert from 'node:assert/strict';
import test from 'node:test';
import { clientLetters, clientLogos, surveyAssignments } from '../data/site.ts';
import { CLIENT_LIMITS, defaultClients, parseClients } from './clients.ts';

const sample = () => ({
  title: 'Our clients',
  lede: 'Government organisations and private companies.',
  count: 102,
  logos: [{ name: 'Fortis', src: '/media/clients/client-01.jpg' }],
  letters: [] as { client: string; quote: string }[],
  surveys: [] as string[],
});

test('defaults match the shipped clients page and stay valid', () => {
  const clients = defaultClients();
  assert.equal(clients.title, 'Our clients');
  assert.equal(clients.count, 100);
  assert.equal(clients.logos.length, clientLogos.length);
  assert.equal(clients.letters.length, clientLetters.length);
  assert.equal(clients.surveys.length, surveyAssignments.length);
  assert.deepEqual(clients.logos[0], { name: clientLogos[0].name, src: clientLogos[0].src });
  const parsed = parseClients(clients);
  assert.equal(typeof parsed, 'object');
});

test('accepts an uploaded logo and trims text', () => {
  const parsed = parseClients({
    ...sample(),
    title: '  Our clients  ',
    logos: [{ name: '  New Co  ', src: '/client-logos/0123456789abcdef' }],
  });
  assert.equal(typeof parsed, 'object');
  if (typeof parsed === 'string') return;
  assert.equal(parsed.title, 'Our clients');
  assert.deepEqual(parsed.logos, [{ name: 'New Co', src: '/client-logos/0123456789abcdef' }]);
});

test('rejects logos that are not site images', () => {
  for (const src of [
    'https://example.com/logo.jpg',
    '/media/clients/../secret.jpg',
    '/media/clients/client-1.jpg',
    '/media/clients/client-01.png',
    '/client-logos/ABCDEF0123456789',
    'javascript:alert(1)',
  ]) {
    const parsed = parseClients({ ...sample(), logos: [{ name: 'Fortis', src }] });
    assert.equal(parsed, 'Each logo needs an image from this site.');
  }
});

test('rejects an empty logo list, a bad count, and an overlong quote', () => {
  assert.equal(parseClients({ ...sample(), logos: [] }), `Keep between 1 and ${CLIENT_LIMITS.logos} logos.`);
  assert.equal(parseClients({ ...sample(), count: 12.5 }), 'Organisations served needs a whole number.');
  assert.equal(parseClients({ ...sample(), count: -1 }), 'Organisations served needs a whole number.');
  assert.equal(
    parseClients({ ...sample(), letters: [{ client: 'Fortis', quote: 'a'.repeat(CLIENT_LIMITS.quote + 1) }] }),
    `Each letter needs a quote, up to ${CLIENT_LIMITS.quote} characters.`,
  );
});

test('allows duplicate logo names', () => {
  const parsed = parseClients({
    ...sample(),
    logos: [
      { name: 'Shoppers Stop', src: '/media/clients/client-14.jpg' },
      { name: 'Shoppers Stop', src: '/media/clients/client-21.jpg' },
    ],
  });
  assert.equal(typeof parsed, 'object');
});
