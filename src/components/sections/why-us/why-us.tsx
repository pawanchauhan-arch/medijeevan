import { Section } from "../../common/section";
import { Container } from "../../common/container";

import { whyUs } from "../../../constants/why-us";

import { FeatureCard } from "./feature-card";

export function WhyUs() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-teal-700">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Your Trusted Medical Tourism Partner
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We simplify every step of your healthcare journey by combining
            expert medical guidance with personalized travel and patient support
            services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {whyUs.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}