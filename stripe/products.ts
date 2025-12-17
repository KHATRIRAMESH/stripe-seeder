import { SubscriptionPlanName } from "./plans";
import Stripe from "stripe";

type LocalProduct = {
  name: SubscriptionPlanName;
  marketing_features: Stripe.ProductCreateParams.MarketingFeature[];
  description: string;
  prices: Array<{
    lookup_key: string;
    amount: number;
    currency: string;
    interval: string;
  }>;
};

export const PRODUCTS: LocalProduct[] = [
  {
    name: SubscriptionPlanName.BASIC,
    marketing_features: [
      {
        name: "200 credits, Enough for 10 short stories (10 pages)",
      },
      {
        name: "Or 5 long stories (20 pages)",
      },
      {
        name: " Or a mix based on user preference",
      },
      {
        name: "Or 5 Long stories",
      },
    ],
    description:
      "Perfect for regular storytellers who want more room to create. Provides a generous credit balance suitable for monthly usage.",
    prices: [
      {
        lookup_key: "basic_monthly",
        amount: 999,
        currency: "usd",
        interval: "month",
      },
    ],
  },
  {
    name: SubscriptionPlanName.PRO,
    marketing_features: [
      {
        name: "600 credits, Enough for 30 short stories (10 pages)",
      },
      {
        name: "Or 17 long stories (20 pages)",
      },
      {
        name: "Ideal for batch story creation or multi-child usage",
      },
    ],
    description:
      "Designed for heavy storytellers, educators, and parents who generate stories frequently. Offers the highest value with the maximum flexibility.",
    prices: [
      {
        lookup_key: "pro_monthly",
        amount: 4999,
        currency: "usd",
        interval: "month",
      },
    ],
  },
];
