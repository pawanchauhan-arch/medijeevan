import { Hero } from "../components/sections/hero";
import { WhyIndia } from "../components/sections/why-choose-india/why-india";
import { PopularTreatments } from "../components/sections/popular-treatments/popular-treatments";
import { PatientJourney } from "../components/sections/patient-journey/patient-journey";
import { PartnerHospitals } from "../components/sections/partner-hospitals";
import { WhyUs } from "../components/sections/why-us";
import {PatientStories} from "../components/sections/patient-stories";
export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyIndia />
      <PopularTreatments />
      <PatientJourney />
      <PartnerHospitals />
      <WhyUs />
      <PatientStories />
    </>
    // <TreatmentPricing />
  );
}
