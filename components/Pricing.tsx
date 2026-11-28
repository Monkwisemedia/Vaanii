"use client";

import Link from "next/link";
import { useState } from "react";
import { PLANS, formatINR, signupHref, type BillingInterval } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function Pricing() {
  const [interval, setInterval] = useState<BillingInterval>("monthly");

  return (
    <>
      <div className="pricing-controls">
        <fieldset className="billing-toggle">
          <legend className="sr-only">Billing interval</legend>
          <label data-active={interval === "monthly"}>
            <input
              type="radio"
              name="billing-interval"
              checked={interval === "monthly"}
              onChange={() => setInterval("monthly")}
            />
            Monthly
          </label>
          <label data-active={interval === "yearly"}>
            <input
              type="radio"
              name="billing-interval"
              checked={interval === "yearly"}
              onChange={() => setInterval("yearly")}
            />
            Yearly <span className="save">2 months free</span>
          </label>
        </fieldset>
      </div>

      <Reveal className="tiers" group>
        {PLANS.map((tier) => (
          <div key={tier.id} className={`tier${tier.featured ? " tier--feat" : ""}`}>
            {tier.badge && <span className="tier__badge">{tier.badge}</span>}
            <h3>{tier.name}</h3>
            <p className="tier__desc">{tier.desc}</p>
            <div className="tier__price">
              {formatINR(tier.price[interval])}
              <span> / {interval === "monthly" ? "month" : "year"}</span>
            </div>

            <div className="tier__stats">
              {tier.stats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <ul>
              {tier.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
              {tier.excluded?.map((f) => (
                <li key={f} className="tier__no">
                  {f}
                </li>
              ))}
            </ul>

            <div className="tier__addons">
              <span className="tier__addons-label">Add-ons</span>
              {tier.addons.map((a) => (
                <p key={a}>{a}</p>
              ))}
              {tier.addonNote && <p className="tier__addons-note">{tier.addonNote}</p>}
            </div>

            <Link className="btn btn--block" href={signupHref(tier.id, interval)}>
              {tier.cta}
            </Link>
          </div>
        ))}
      </Reveal>
    </>
  );
}
