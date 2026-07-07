import { Section } from "../../common/section";
import { Container } from "../../common/container";

import { hospitals } from "../../../constants/hospitals";

import { HospitalCard } from "./hospital-card";

export function PartnerHospitals() {
  return (
    <Section>
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-teal-700">
            Partner Hospitals
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Trusted Hospitals Across India
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We collaborate with internationally accredited hospitals known for
            exceptional patient care, advanced technology, and outstanding
            clinical outcomes.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {hospitals.map((hospital) => (
            <HospitalCard
              key={hospital.id}
              hospital={hospital}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}