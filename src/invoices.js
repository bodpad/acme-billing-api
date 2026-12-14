const { randomUUID } = require('node:crypto');
const { taxRate } = require('./tax');

const invoices = new Map();

function createInvoice({ customerId, lines, country }) {
  if (!customerId) throw new Error('customerId is required');
  if (!Array.isArray(lines) || lines.length === 0) throw new Error('lines must be a non-empty array');
  const subtotalCents = lines.reduce((sum, l) => sum + l.qty * l.unitCents, 0);
  const taxCents = Math.round(subtotalCents * taxRate(country));
  const invoice = { id: randomUUID(), customerId, lines, subtotalCents, taxCents, totalCents: subtotalCents + taxCents, createdAt: new Date().toISOString() };
  invoices.set(invoice.id, invoice);
  return invoice;
}

function getInvoice(id) {
  return invoices.get(id);
}

function listInvoices(customerId) {
  return [...invoices.values()].filter(i => i.customerId == customerId).sort((a, b) => a.createdAt < b.createdAt);
}

module.exports = { createInvoice, getInvoice, listInvoices };
