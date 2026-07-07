import {
  ClipboardList,
  FileHeart,
  BadgeDollarSign,
  Plane,
  Hospital,
  HeartHandshake,
} from "lucide-react";

import { JourneyStep } from "../types/patient-journey";

export const patientJourney: JourneyStep[] = [
  {
    id: 1,
    title: "Submit Your Inquiry",
    description:
      "Tell us about your medical condition through our secure inquiry form.",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "Medical Record Review",
    description:
      "Our specialists review your reports and recommend suitable hospitals and doctors.",
    icon: FileHeart,
  },
  {
    id: 3,
    title: "Treatment Plan & Cost",
    description:
      "Receive a personalized treatment plan with transparent pricing and estimated timelines.",
    icon: BadgeDollarSign,
  },
  {
    id: 4,
    title: "Visa & Travel Assistance",
    description:
      "We help arrange your medical visa, airport pickup, accommodation, and interpreter if required.",
    icon: Plane,
  },
  {
    id: 5,
    title: "Treatment in India",
    description:
      "Receive world-class treatment at leading accredited hospitals with dedicated support.",
    icon: Hospital,
  },
  {
    id: 6,
    title: "Recovery & Follow-up",
    description:
      "We stay connected after treatment to support your recovery and follow-up consultations.",
    icon: HeartHandshake,
  },
];