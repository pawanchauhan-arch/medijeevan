import Image from "next/image";
import { Star, BadgeCheck } from "lucide-react";

import { PatientStory } from "../../../types/patient-story";

interface PatientStoryCardProps {
  story: PatientStory;
}

export function PatientStoryCard({
  story,
}: PatientStoryCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-72">
        <Image
          src={story.image}
          alt={story.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="space-y-5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              {story.name}
            </h3>

            <p className="text-sm text-slate-500">
              {story.countryFlag} {story.country}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            {story.year}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: story.rating }).map((_, index) => (
            <Star
              key={index}
              className="h-4 w-4 fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-teal-700" />

            <span className="font-medium">
              {story.treatment}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            {story.hospital}
          </p>
        </div>

        <p className="leading-7 text-slate-600">
          "{story.story}"
        </p>
      </div>
    </div>
  );
}