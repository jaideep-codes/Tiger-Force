import assert from 'node:assert/strict';
import test from 'node:test';
import { parseClientNames, parseContracts } from './clients.ts';

const contract = {
  client: 'Jamia Millia Islamia',
  services: 'General manpower',
  period: 'Sep 2026 to date',
  deployed: 894,
  place: 'New Delhi',
};

test('accepts and trims contracts', () => {
  const result = parseContracts([{ ...contract, client: '  Jamia Millia Islamia ', deployed: '894' }]);
  assert.deepEqual(result, [contract]);
});

test('rejects a contract without an organisation', () => {
  assert.equal(typeof parseContracts([{ ...contract, client: ' ' }]), 'string');
});

test('rejects a contract with a fractional or negative headcount', () => {
  assert.equal(typeof parseContracts([{ ...contract, deployed: 2.5 }]), 'string');
  assert.equal(typeof parseContracts([{ ...contract, deployed: -1 }]), 'string');
});

test('rejects a body that is not a list', () => {
  assert.equal(typeof parseContracts({ contract }), 'string');
  assert.equal(typeof parseClientNames('Jamia'), 'string');
});

test('trims names, drops blanks and duplicates', () => {
  assert.deepEqual(parseClientNames([' MTNL ', '', 'Indian Oil', 'mtnl']), ['MTNL', 'Indian Oil']);
});

test('rejects an overlong name', () => {
  assert.equal(typeof parseClientNames(['x'.repeat(161)]), 'string');
});
