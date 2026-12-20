import assert from 'node:assert/strict';
import test from 'node:test';
import { defaultWhatsapp, whatsappDigits, whatsappDisplay, whatsappLink } from '../data/site.ts';
import { OFFICE_LIMIT, parseSite } from './contact.ts';

const sample = () => ({
  email: 'info@tigerforcegroup.com',
  emailAlt: 'tigerforce007@yahoo.com',
  phones: ['9818331636', '01146091507'],
  whatsapp: '9266972224',
  offices: [{ label: 'Delhi office', line: 'K-316, Lado Sarai, New Delhi 110 030' }],
});

test('accepts a WhatsApp number and extra offices', () => {
  const parsed = parseSite({
    ...sample(),
    whatsapp: '  +91 9876543210  ',
    offices: [
      { label: '  Delhi office  ', line: '  K-316, Lado Sarai  ' },
      { label: 'Pune office', line: 'Baner Road, Pune' },
    ],
  });
  assert.equal(typeof parsed, 'object');
  if (typeof parsed === 'string') return;
  assert.equal(parsed.whatsapp, '+91 9876543210');
  assert.equal(parsed.offices.length, 2);
  assert.deepEqual(parsed.offices[0], { label: 'Delhi office', line: 'K-316, Lado Sarai' });
});

test('rejects a missing WhatsApp number', () => {
  assert.equal(parseSite({ ...sample(), whatsapp: '' }), 'Enter a WhatsApp number.');
  assert.equal(parseSite({ ...sample(), whatsapp: '123' }), 'Enter a WhatsApp number.');
});

test('keeps between 1 and the office limit', () => {
  assert.equal(parseSite({ ...sample(), offices: [] }), `Keep between 1 and ${OFFICE_LIMIT} offices.`);
  const tooMany = Array.from({ length: OFFICE_LIMIT + 1 }, (_, index) => ({
    label: `Office ${index + 1}`,
    line: `Address ${index + 1}`,
  }));
  assert.equal(parseSite({ ...sample(), offices: tooMany }), `Keep between 1 and ${OFFICE_LIMIT} offices.`);
});

test('WhatsApp helpers add the country code for a 10-digit number', () => {
  assert.equal(whatsappDigits('9266972224'), '919266972224');
  assert.equal(whatsappDisplay('9266972224'), '+91 9266972224');
  assert.equal(whatsappLink('9266972224'), 'https://wa.me/919266972224');
  assert.equal(whatsappDigits(defaultWhatsapp), '919266972224');
});
