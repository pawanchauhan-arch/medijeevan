import {
  Clock3,
  ShieldCheck,
  HeartHandshake,
  Hospital,
} from "lucide-react";

const features = [
  {
    icon: Clock3,
    title: "Response within 24 Hours",
    description:
      "Our medical coordinators review every inquiry quickly.",
  },
  {
    icon: Hospital,
    title: "Leading Indian Hospitals",
    description:
      "Access top NABH & JCI accredited hospitals.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Coordinator",
    description:
      "One point of contact from inquiry to treatment.",
  },
  {
    icon: ShieldCheck,
    title: "100% Confidential",
    description:
      "Your medical reports remain private and secure.",
  },
];

export function TrustPanel() {
  return (
    <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Why Choose Medijeevan?
      </h2>

      <p className="mt-3 text-slate-600">
        We make your medical journey simple, transparent, and stress-free.
      </p>

      <div className="mt-8 space-y-6">
        {features.map((feature) => (
          <div key={feature.title} className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
              <feature.icon className="h-6 w-6 text-teal-700" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}