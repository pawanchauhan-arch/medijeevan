import Link from "next/link";
import { HeartPulse } from "lucide-react";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="MediJeevan India"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
        <HeartPulse className="h-5 w-5" />
      </div>

      <div className="leading-none">
        <p className="text-lg font-bold text-slate-900">
          MediJeevan
        </p>

        <p className="text-xs text-slate-500">
          Medical Tourism
        </p>
      </div>
    </Link>
  );
}