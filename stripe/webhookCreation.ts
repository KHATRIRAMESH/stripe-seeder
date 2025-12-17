import Stripe from "stripe";
import "dotenv/config";
console.log("Env:", process.env.STRIPE_SECRET_KEY);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

async function createWebhook() {
  const webhook = await stripe.webhookEndpoints.create({
    url: process.env.url!,

    enabled_events: [
      "checkout.session.completed",
      "charge.succeeded",
      "charge.updated",
      "checkout.session.async_payment_failed",
      "checkout.session.async_payment_succeeded",
      "checkout.session.completed",
      "checkout.session.expired",
      "customer.created",
      "customer.updated",
      "customer.subscription.created",
      "customer.subscription.deleted",
      "customer.subscription.updated",

      "invoice_payment.paid",
      "invoice.created",
      "invoice.finalized",
      "invoice.paid",
      "invoice.payment_failed",
      "invoice.payment_succeeded",
      "payment_intent.created",
      "payment_intent.succeeded",
    ],
  });

  console.log("Webhook created:", webhook.id);
  console.log("Signing secret:", webhook.secret);
}

createWebhook();
