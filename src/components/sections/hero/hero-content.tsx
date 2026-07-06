import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroContent } from "../../../constants/hero";

import { TrustHighlights } from "./trust-highlights";

export function HeroContent() {
  return (
    <div className="flex flex-col items-start">
      {/* Badge */}
      <div className="mb-6 inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-4 py-2">
        <span className="text-sm font-medium text-teal-700">
          {heroContent.badge}
        </span>
      </div>

      {/* Heading */}
      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
        {heroContent.title}
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        {heroContent.description}
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link href={heroContent.primaryButton.href}>
          <Button size="lg" className="h-12 px-8">
            {heroContent.primaryButton.text}
          </Button>
        </Link>

        <Link href={heroContent.secondaryButton.href}>
          <Button variant="outline" size="lg" className="h-12 px-8">
            {heroContent.secondaryButton.text}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Trust */}
      <div className="mt-10">
        <TrustHighlights />
      </div>
    </div>
  );
}
