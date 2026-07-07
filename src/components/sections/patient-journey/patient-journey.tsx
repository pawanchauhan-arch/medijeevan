import { Section } from "../../common/section";
import { Container } from "../../common/container";
import { patientJourney } from "../../../constants/patient-journey";

import { JourneyStep } from "./journey-step";

export function PatientJourney() {
  return (
    <Section className="bg-slate-50">
      <Container>
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold tracking-wide text-teal-700 uppercase">
            Patient Journey
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900">
            Your Medical Journey Made Simple
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            From your first consultation to your safe return home, our
            experienced coordinators support you at every stage of your medical
            journey in India.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {patientJourney.map((step) => (
            <JourneyStep
              key={step.id}
              step={step.id}
              title={step.title}
              description={step.description}
              icon={step.icon}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl bg-teal-700 px-8 py-12 text-center text-white">
          <h3 className="text-3xl font-bold">
            Ready to Start Your Treatment Journey?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-teal-100">
            Share your medical reports with us and receive a free treatment plan
            and cost estimate from leading hospitals in India.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="rounded-xl bg-white px-6 py-3 font-semibold text-teal-700 transition hover:bg-slate-100"
            >
              Get Free Consultation
            </a>

            <a
              href="/contact"
              className="rounded-xl border border-white px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-teal-700"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
