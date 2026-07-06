import { LucideIcon } from "lucide-react";

interface FloatingCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function FloatingCard({
  icon: Icon,
  title,
  description,
  className,
}: FloatingCardProps) {
  return (
    <div
      className={`absolute rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-teal-100 p-2">
          <Icon className="h-5 w-5 text-teal-700" />
        </div>

        <div>
          <h4 className="font-semibold text-slate-900">
            {title}
          </h4>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}