# acme-billing-api

Billing API for Acme Widgets. Creates invoices for orders and computes tax.

```
npm start        # http://localhost:3002
npm test
```

| Method | Path | |
|---|---|---|
| GET | /health | liveness |
| POST | /invoices | create an invoice from `{customerId, lines: [{sku, qty, unitCents}], country}` |
| GET | /invoices/:id | read one invoice |
