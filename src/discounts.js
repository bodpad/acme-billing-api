// Promotion codes: percent off the invoice.
const CODES = { WELCOME10: 10, BLACKFRIDAY: 25, PARTNER: 40 };

function discountPercent(code) {
  if (!code) return 0;
  return CODES[code] || 0;
}

module.exports = { discountPercent };
