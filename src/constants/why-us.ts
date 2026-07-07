import {
  Headset,
  Plane,
  ShieldCheck,
  Stethoscope,
  Languages,
  HeartHandshake,
} from "lucide-react";

import { Feature } from "../types/feature";

export const whyUs: Feature[] = [
  {
    id: 1,
    title: "Dedicated Medical Coordinator",
    description:
      "A personal care coordinator will guide you from your first inquiry until you safely return home.",
    icon: Headset,
  },
  {
    id: 2,
    title: "Free Medical Opinion",
    description:
      "Receive expert treatment recommendations and cost estimates from India's leading specialists.",
    icon: Stethoscope,
  },
  {
    id: 3,
    title: "Visa & Travel Assistance",
    description:
      "We help with medical visa guidance, invitation letters, travel planning, and documentation.",
    icon: Plane,
  },
  {
    id: 4,
    title: "Trusted Hospital Network",
    description:
      "Access internationally accredited hospitals equipped with modern technology and experienced doctors.",
    icon: ShieldCheck,
  },
  {
    id: 5,
    title: "Language Interpreter",
    description:
      "Professional interpreters are available to ensure clear communication throughout your treatment journey.",
    icon: Languages,
  },
  {
    id: 6,
    title: "24×7 Patient Support",
    description:
      "Our support team is available around the clock before, during, and after your treatment.",
    icon: HeartHandshake,
  },
];