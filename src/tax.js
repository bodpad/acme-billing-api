// VAT / sales-tax rates by ISO country code. Unknown countries are not taxed.
const RATES = { LT: 0.21, DE: 0.19, FR: 0.20, GB: 0.20, US: 0.0 };

function taxRate(country) {
  return RATES[String(country || '').toUpperCase()] ?? 0;
}

module.exports = { taxRate, RATES };
