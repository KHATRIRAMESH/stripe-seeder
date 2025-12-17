# Stripe seeder

This project includes a TypeScript seeding script to create products and prices in a Stripe account.

## Usage

- Install dependencies: `pnpm install`
- Run the seeder (set `STRIPE_SECRET_KEY` env var to a secret key with permission to create products/prices):

```bash
STRIPE_SECRET_KEY=sk_test_... pnpm run seed
```

The seeder is idempotent: it will reuse existing products with the same name and skip prices that already exist (it checks by `lookup_key`).
# stripe-seeder
