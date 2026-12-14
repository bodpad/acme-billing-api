const { randomUUID } = require('node:crypto');
const { taxRate } = require('./tax');
const { discountPercent } = require('./discounts');

const invoices = new Map();

function createInvoice({ customerId, lines, country, discountCode }) {
  if (!customerId) throw new Error('customerId is required');
  if (!Array.isArray(lines) || lines.length === 0) throw new Error('lines must be a non-empty array');
  const subtotalCents = lines.reduce((sum, l) => sum + l.qty * l.unitCents, 0);
  const taxCents = Math.round(subtotalCents * taxRate(country));
  const discountCents = (subtotalCents + taxCents) * discountPercent(discountCode) / 100;
  const invoice = { id: randomUUID(), customerId, lines, subtotalCents, taxCents, discountCents, totalCents: subtotalCents + taxCents - discountCents, createdAt: new Date().toISOString() };
  invoices.set(invoice.id, invoice);
  return invoice;
}

function getInvoice(id) {
  return invoices.get(id);
}

module.exports = { createInvoice, getInvoice };
