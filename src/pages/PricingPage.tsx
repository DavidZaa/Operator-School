import { CheckCircle2 } from "lucide-react";

import { planLabels } from "@/domain/labels";
import { pricingPlans } from "@/data/pricing";

export function PricingPage() {
  return (
    <section className="page-stack">
      <PageHeader eyebrow="Monetization built in" title="Pricing for individuals, cohorts, teams, and enterprise transformation." text="The MVP is payments-ready: plans, limits, checkout calls-to-action, and entitlement language are modeled in the product." />
      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article className={plan.id === "team" ? "pricing-card featured" : "pricing-card"} key={plan.id}>
            <span className="plan-name">{planLabels[plan.id]}</span>
            <div className="price-row">
              <strong>{plan.price}</strong>
              <span>{plan.cadence}</span>
            </div>
            <p>{plan.buyer}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={16} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <small>{plan.limits}</small>
            <a className="primary-link compact" href="#/signup">
              {plan.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <header className="page-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </header>
  );
}
