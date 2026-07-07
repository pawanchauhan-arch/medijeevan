import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Hospital } from "../../../types/hospital";

interface HospitalCardProps {
  hospital: Hospital;
}

export function HospitalCard({
  hospital,
}: HospitalCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64">
        <Image
          src={hospital.image}
          alt={hospital.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">
            {hospital.name}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-slate-500">
            <MapPin className="h-4 w-4" />
            {hospital.city}
          </div>
        </div>

        <p className="leading-7 text-slate-600">
          {hospital.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {hospital.accreditation.map((item) => (
            <span
              key={item}
              className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center">
            <ShieldCheck className="mr-3 h-5 w-5 text-teal-600" />
            <span>{hospital.established}</span>
          </div>

          <div className="flex items-center">
            <Building2 className="mr-3 h-5 w-5 text-teal-600" />
            <span>{hospital.beds}+ Beds</span>
          </div>

          <div className="flex items-center">
            <Stethoscope className="mr-3 h-5 w-5 text-teal-600" />
            <span>{hospital.doctors}+ Doctors</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {hospital.specialties.slice(0, 3).map((specialty) => (
            <span
              key={specialty}
              className="rounded-full border border-slate-200 px-3 py-1 text-sm"
            >
              {specialty}
            </span>
          ))}
        </div>

        <Button className="w-full">
          <Link
            href={`/hospitals/${hospital.slug}`}
            className="flex items-center justify-center"
          >
            View Hospital
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}