import Link from "next/link";

import { Section } from "../../common/section";
import { Container } from "../../common/container";
import { Button } from "@/components/ui/button";

import { treatments } from "../../../constants/treatments";

import { TreatmentCard } from "./treatment-card";

export function PopularTreatments() {
  return (
    <Section>
      <Container>
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-teal-700">
            Popular Treatments
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900">
            World-Class Medical Treatments in India
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We connect international patients with India's leading hospitals
            for advanced treatments across multiple specialties, delivered by
            experienced surgeons using modern medical technology.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {treatments.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Button
            size="lg"
            className="rounded-xl px-8"
          >
            <Link href="/treatments">
              Explore All Treatments
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}