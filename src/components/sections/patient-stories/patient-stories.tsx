import { Section } from "../../common/section";
import { Container } from "../../common/container";

import { patientStories } from "../../../constants/patient-stories";

import { PatientStoryCard } from "./patient-story-card";

export function PatientStories() {
  return (
    <Section>
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-teal-700">
            Success Stories
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Real Stories From International Patients
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Thousands of patients trust us every year for safe,
            affordable, and world-class medical treatment in India.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {patientStories.map((story) => (
            <PatientStoryCard
              key={story.id}
              story={story}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}