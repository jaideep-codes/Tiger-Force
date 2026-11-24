import assert from 'node:assert/strict';
import test from 'node:test';
import { acceptEnquiry } from './delivery.ts';
import { memoryKv } from './kv.ts';

const enquiry = {
  name: 'Asha Verma',
  phone: '9810012345',
  email: 'asha@example.com',
  service: 'Security',
  message: 'Gate at a Noida office, 12 guards.',
};

test('saves an enquiry when email is not configured', async () => {
  const kv = memoryKv();
  const result = await acceptEnquiry(enquiry, {
    kv,
    email: async () => {
      throw new Error('Email is not configured.');
    },
  });
  assert.equal(result.ok, true);
  const stored = JSON.parse((await kv.get('tf:enquiries')) || '[]');
  assert.equal(stored.length, 1);
  assert.equal(stored[0].name, 'Asha Verma');
  assert.equal(stored[0].status, 'new');
});

test('still accepts an enquiry when storage fails but email succeeds', async () => {
  let mailed = false;
  const result = await acceptEnquiry(enquiry, {
    kv: {
      async get() {
        throw new Error('readonly');
      },
      async set() {
        throw new Error('readonly');
      },
    },
    email: async () => {
      mailed = true;
    },
  });
  assert.equal(result.ok, true);
  assert.equal(mailed, true);
});

test('rejects an enquiry when both storage and email fail', async () => {
  const result = await acceptEnquiry(enquiry, {
    kv: {
      async get() {
        return null;
      },
      async set() {
        throw new Error('readonly');
      },
    },
    email: async () => {
      throw new Error('Email is not configured.');
    },
  });
  assert.equal(result.ok, false);
});

test('stores several services in a stable order', async () => {
  const kv = memoryKv();
  const result = await acceptEnquiry(
    { ...enquiry, service: 'Manpower, Security, Housekeeping' },
    {
      kv,
      email: async () => {
        throw new Error('Email is not configured.');
      },
    },
  );
  assert.equal(result.ok, true);
  const stored = JSON.parse((await kv.get('tf:enquiries')) || '[]');
  assert.equal(stored[0].service, 'Security, Housekeeping, Manpower');
});

test('rejects an unknown service alongside a real one', async () => {
  const kv = memoryKv();
  const result = await acceptEnquiry({ ...enquiry, service: 'Security, Catering' }, { kv, email: async () => {} });
  assert.equal(result.ok, false);
  assert.equal(await kv.get('tf:enquiries'), null);
});

test('rejects an enquiry with no phone', async () => {
  const kv = memoryKv();
  const result = await acceptEnquiry({ ...enquiry, phone: '123' }, { kv, email: async () => {} });
  assert.equal(result.ok, false);
  assert.equal(await kv.get('tf:enquiries'), null);
});
