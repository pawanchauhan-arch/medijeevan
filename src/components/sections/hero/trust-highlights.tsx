import { CheckCircle2 } from "lucide-react";

import { heroContent } from "../../../constants/hero";

export function TrustHighlights() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {heroContent.trustHighlights.map((item) => (
        <div
          key={item}
          className="flex items-center gap-3"
        >
          <CheckCircle2 className="h-5 w-5 text-teal-600" />

          <span className="text-sm font-medium text-slate-700">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}