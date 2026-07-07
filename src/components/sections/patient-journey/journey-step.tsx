import { LucideIcon } from "lucide-react";

interface JourneyStepProps {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function JourneyStep({
  step,
  title,
  description,
  icon: Icon,
}: JourneyStepProps) {
  return (
    <div className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Step Number */}
      <div className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white shadow-lg">
        {step}
      </div>

      {/* Icon */}
      <div className="mb-6 mt-2 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
        <Icon className="h-8 w-8" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-slate-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}