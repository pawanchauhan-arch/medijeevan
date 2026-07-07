import Image from "next/image";
import { HeartHandshake, Plane } from "lucide-react";

import { FloatingCard } from "./floating-card";

export function HeroImage() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Decorative Background Glow */}
      <div className="absolute -inset-6 -z-10 rounded-full bg-teal-100/40 blur-3xl" />

      {/* Hero Image */}
      <div className="group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.12)]">
        <Image
          src="/images/hero/hero-banner.jpg"
          alt="Welcome to Medijeevan"
          width={1024}
          height={576}
          priority
          className="h-auto w-full object-contain"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent" />
      </div>

      {/* Floating Card - Left */}
      <FloatingCard
        icon={HeartHandshake}
        title="24×7 Patient Support"
        description="Dedicated Care Coordinator"
        className="top-12 -left-8 hidden lg:block"
      />

      {/* Floating Card - Right */}
      <FloatingCard
        icon={Plane}
        title="Medical Visa Assistance"
        description="Travel & Hotel Support"
        className="-right-8 bottom-12 hidden lg:block"
      />
    </div>
  );
}
