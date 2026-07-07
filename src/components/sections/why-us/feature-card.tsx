import { Feature } from "../../../types/feature";

interface FeatureCardProps {
  feature: Feature;
}

export function FeatureCard({
  feature,
}: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
        <Icon className="h-8 w-8" />
      </div>

      <h3 className="text-xl font-semibold text-slate-900">
        {feature.title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {feature.description}
      </p>
    </div>
  );
}