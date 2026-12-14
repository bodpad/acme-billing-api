const test = require('node:test');
const assert = require('node:assert');
const { createInvoice } = require('../src/invoices');

test('totals include tax', () => {
  const inv = createInvoice({ customerId: 'c1', lines: [{ sku: 'W-1', qty: 2, unitCents: 1000 }], country: 'LT' });
  assert.strictEqual(inv.subtotalCents, 2000);
  assert.strictEqual(inv.taxCents, 420);
  assert.strictEqual(inv.totalCents, 2420);
});
