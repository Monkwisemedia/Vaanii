/**
 * Central config for the marketing site + signup funnel.
 * Prices are the source of truth for what's shown on the page; the actual
 * charge is driven by the Razorpay Plan IDs in the env vars (see .env.example).
 */

export const SITE = {
  name: "Vaanii",
  domain: "vaanii.in",
  url: "https://vaanii.in",
  // Where a paid-up, logged-in customer is sent to use the actual product.
  // Override with NEXT_PUBLIC_PORTAL_URL in the environment if it ever moves.
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.vaanii.in",
};

export const NAV_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

export type DemoChannel = "whatsapp" | "instagram";

export const DEMO_CHANNELS: { id: DemoChannel; label: string }[] = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram" },
];

export type BillingInterval = "monthly" | "yearly";
export type TierId = "ai-starter" | "ai-business" | "ai-growth-360";

export interface Tier {
  id: TierId;
  name: string;
  featured?: boolean;
  badge?: string;
  desc: string;
  price: Record<BillingInterval, number>;
  stats: { value: string; label: string }[];
  features: string[];
  excluded?: string[];
  addons: string[];
  addonNote?: string;
  cta: string;
}

// Yearly = "2 months free" (10x monthly) on every plan.
function withYearly(monthly: number): Record<BillingInterval, number> {
  return { monthly, yearly: monthly * 10 };
}

// Siraa Labs list price + 60%, rounded to the nearest ₹…99 / round thousand:
// ₹2,999 → ₹4,799 · ₹7,999 → ₹12,799 · ₹35,000 → ₹56,000.
// Add-ons below are +60% too. Meta ad *spend* figures are pass-through, not marked up.
export const PLANS: Tier[] = [
  {
    id: "ai-starter",
    name: "AI Starter",
    desc: "Never miss a customer enquiry.",
    price: withYearly(4799),
    stats: [
      { value: "50", label: "new leads / day" },
      { value: "1", label: "owner / admin login" },
    ],
    features: [
      "AI replies on WhatsApp or Instagram",
      "Quick follow-up",
      "Basic lead inbox with contact details & conversation history",
      "Email support",
    ],
    excluded: ["Salesperson seats", "Daily reports", "Custom workflows", "Meta ads management"],
    addons: ["Lead booster: 150 leads/day · +₹3,200/mo"],
    cta: "Start with Starter",
  },
  {
    id: "ai-business",
    name: "AI Business",
    featured: true,
    badge: "Most popular",
    desc: "Turn enquiries into qualified sales opportunities.",
    price: withYearly(12799),
    stats: [
      { value: "150", label: "new leads / day" },
      { value: "3", label: "salesperson seats" },
    ],
    features: [
      "WhatsApp and Instagram AI agents",
      "Quick follow-up",
      "Lead qualification",
      "Full CRM and sales pipeline",
      "Salesperson assignment",
      "Daily reports: qualified leads, won leads & reasons for lack of interest",
      "Priority support",
      "Custom workflows (quoted by complexity)",
    ],
    addons: [
      "500 leads/day · +₹8,000/mo",
      "Extra seats · +₹1,600/seat/mo",
      "Meta ads management · +₹19,200/mo",
    ],
    addonNote: "Ad spend separate, starts at ₹10,000/mo.",
    cta: "Get AI Business",
  },
  {
    id: "ai-growth-360",
    name: "AI Growth 360",
    desc: "Generate leads, qualify them with AI, and manage sales in one place.",
    price: withYearly(56000),
    stats: [
      { value: "500", label: "new leads / day" },
      { value: "7", label: "salesperson seats" },
    ],
    features: [
      "Everything in AI Business",
      "Managed Meta advertising",
      "₹10,000 Meta ad spend included",
      "Campaign performance visibility",
      "Daily reports: qualified leads, won leads & reasons for lack of interest",
      "Priority support",
      "Custom workflows (quoted by complexity)",
    ],
    addons: ["2,000 leads/day · +₹40,000/mo", "Extra seats · +₹1,600/seat/mo"],
    addonNote: "Ad spend above the included ₹10,000 charged separately.",
    cta: "Get Growth 360",
  },
];

export const PLAN_NOTES = [
  "Lead limits refer to unique new leads per day across connected channels; repeat messages from the same lead are not counted as new leads.",
  "AI Starter includes a basic lead inbox for viewing leads and conversations, but no salesperson seats or advanced CRM workflows.",
  "Quick follow-up is included in every plan. Messaging and AI usage remain subject to platform policies and applicable usage limits or charges.",
  "Custom workflow development is available only on AI Business and AI Growth 360, quoted separately according to complexity.",
  "Meta ad spend above the included ₹10,000 in Growth 360 is charged separately. The Business ads add-on excludes ad spend.",
  "Prices are in INR; applicable taxes, platform messaging fees and separately quoted implementation work are additional unless agreed otherwise.",
];

export function findTier(id: string | undefined): Tier | undefined {
  return PLANS.find((t) => t.id === id);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function signupHref(tier: TierId, interval: BillingInterval = "monthly"): string {
  return `/signup?plan=${tier}&interval=${interval}`;
}
