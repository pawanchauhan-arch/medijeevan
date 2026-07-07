import Link from "next/link";
import { ArrowRight, Clock3, HeartPulse, IndianRupee } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Treatment } from "../../../types/treatment";

interface TreatmentCardProps {
  treatment: Treatment;
}

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={treatment.image}
          alt={treatment.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            {treatment.title}
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            {treatment.shortDescription}
          </p>
        </div>

        <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <IndianRupee className="h-5 w-5 text-teal-700" />

            <span className="text-sm text-slate-600">
              Starting From
            </span>

            <span className="ml-auto font-semibold text-slate-900">
              {treatment.startingPrice}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 className="h-5 w-5 text-teal-700" />

            <span className="text-sm text-slate-600">
              Hospital Stay
            </span>

            <span className="ml-auto font-semibold text-slate-900">
              {treatment.duration}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <HeartPulse className="h-5 w-5 text-teal-700" />

            <span className="text-sm text-slate-600">
              Recovery
            </span>

            <span className="ml-auto font-semibold text-slate-900">
              {treatment.recovery}
            </span>
          </div>
        </div>

        <Button  className="w-full">
          <Link href={`/treatments/${treatment.slug}`}>
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}