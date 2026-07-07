import { Section } from "../../common/section";
import { Container } from "../../common/container";

import { whyIndia } from "../../../constants/why-india";

import { FeatureCard } from "./feature-card";

export function WhyIndia() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-teal-700">
            Why India
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900">
            Why Choose India for Medical Treatment?
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            India is one of the world's leading destinations for advanced
            medical care, combining internationally accredited hospitals,
            experienced specialists, cutting-edge technology, and affordable
            treatment costs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {whyIndia.map((item) => (
            <FeatureCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}