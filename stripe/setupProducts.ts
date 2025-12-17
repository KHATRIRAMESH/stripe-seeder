import Stripe from "stripe";
import { PRODUCTS } from "./products";
import "dotenv/config";
const stripe_key = process.env.STRIPE_SECRET_KEY;
if (!stripe_key) {
  console.error(
    "Stripe key not found. Set STRIPE_SECRET_KEY environment variable."
  );
  process.exit(1);
}

const stripe = new Stripe(stripe_key!);

async function updateOrCreateProducts() {
  for (const product of PRODUCTS) {
    try {
      // Create the product (or reuse an existing one with the same name)
      let createdProduct = undefined as any;
      const existingProducts = await stripe.products.list({ limit: 100 });
      const found = existingProducts.data.find((p) => p.name === product.name);
      if (found) {
        createdProduct = found;
        console.log(
          ` Reusing existing product ${product.name} (${createdProduct.id})`
        );
      } else {
        createdProduct = await stripe.products.create({
          name: product.name,
          marketing_features: product.marketing_features,
          description: product.description,
        });
        console.log(` Created product ${product.name} (${createdProduct.id})`);
      }

      // For each price, skip if a price with the same lookup_key already exists
      for (const price of product.prices) {
        try {
          const existing = await stripe.prices.list({
            lookup_keys: [price.lookup_key] as any,
            limit: 1,
          });
          if (existing.data && existing.data.length > 0) {
            console.log(
              ` Price with lookup_key=${price.lookup_key} already exists; skipping.`
            );
            continue;
          }

          const createdPrice = await stripe.prices.create({
            product: createdProduct.id,
            unit_amount: price.amount,
            currency: price.currency,
            recurring: {
              interval:
                price.interval as Stripe.PriceCreateParams.Recurring.Interval,
            },
            lookup_key: price.lookup_key,
          });

          console.log(
            `  Created price ${createdPrice.id} (${price.lookup_key}) for product ${product.name}`
          );
        } catch (err) {
          console.error(
            `  Failed to create price ${price.lookup_key} for product ${product.name}:`,
            err
          );
        }
      }

      console.log(`Created product: ${product.name}`);
    } catch (err) {
      console.error(`Failed to create product ${product.name}:`, err);
    }
  }
}

updateOrCreateProducts();
