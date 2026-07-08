import { Clock3, ShieldCheck, Upload } from "lucide-react";

export function InquiryHero() {
  return (
    <section className="bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 py-20 text-white">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            Free Medical Consultation
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Get Your Free Medical Opinion from India's Leading Specialists
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-teal-100">
            Upload your medical reports and receive a personalized treatment
            plan, estimated cost, and hospital recommendations within
            <span className="font-semibold text-white"> 24 hours.</span>
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <Clock3 className="h-5 w-5" />
              <span>24 Hour Response</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              <span>100% Confidential</span>
            </div>

            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              <span>Secure Report Upload</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}