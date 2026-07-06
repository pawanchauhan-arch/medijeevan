import Image from "next/image";
import { HeartHandshake, Plane } from "lucide-react";

import { FloatingCard } from "./floating-card";

export function HeroImage() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.12)]">
        <Image
          src="/images/hero/medical-tourism-hero.webp"
          alt="Medical consultation in India"
          width={700}
          height={800}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <FloatingCard
        icon={HeartHandshake}
        title="24/7 Patient Support"
        description="Dedicated Care Coordinator"
        className="-left-8 top-12 hidden lg:block"
      />

      <FloatingCard
        icon={Plane}
        title="Travel Assistance"
        description="Visa & Accommodation"
        className="-right-8 bottom-12 hidden lg:block"
      />
    </div>
  );
}