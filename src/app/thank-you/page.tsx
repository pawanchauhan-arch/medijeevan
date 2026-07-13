import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-4 py-10 sm:px-6">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-blue-200/30 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-sky-100/40 blur-3xl" />

      <div className="relative w-full max-w-xl animate-[fadeIn_0.5s_ease-out] rounded-2xl border border-white/60 bg-white/80 p-6 text-center shadow-xl ring-1 ring-black/5 backdrop-blur-xl sm:rounded-3xl sm:p-8 md:p-10">

        {/* Success Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-100/70 sm:h-24 sm:w-24">
          <svg
            className="h-10 w-10 text-emerald-600 sm:h-12 sm:w-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Brand */}
        <div className="mt-6 sm:mt-7">
          <h2 className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-xl font-bold tracking-tight text-transparent sm:text-2xl">
            MediJeevan
          </h2>

          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-gray-500 sm:text-sm">
            International Patient Services
          </p>
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-2xl font-bold leading-tight text-gray-900 sm:mt-8 sm:text-3xl md:text-4xl">
          Thank You!
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600 sm:mt-4 sm:text-base">
          Your medical inquiry has been submitted successfully. Our
          International Patient Care Team has received your information.
        </p>

        {/* Email Confirmation */}
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/80 p-4 text-left sm:mt-7 sm:rounded-2xl sm:p-5">
          <div className="flex gap-3">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg">
              📧
            </span>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                Check your email
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm">
                We have sent a confirmation email containing your inquiry
                details and reference information.
              </p>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-5 rounded-xl border border-gray-100 bg-gray-50/80 p-4 text-left sm:mt-6 sm:rounded-2xl sm:p-5">
          <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
            What happens next?
          </h3>

          <div className="mt-4 space-y-4">

            <div className="flex gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white shadow-sm">
                1
              </span>

              <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                Our medical team will review your case.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white shadow-sm">
                2
              </span>

              <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                Specialists will evaluate your medical requirements.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-medium text-white shadow-sm">
                3
              </span>

              <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                Your dedicated coordinator will contact you within 24 hours.
              </p>
            </div>

          </div>
        </div>

        {/* Security */}
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500 sm:mt-6 sm:text-sm">
          <svg
            className="h-4 w-4 flex-shrink-0 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11c.552 0 1-.448 1-1V7a1 1 0 10-2 0v3c0 .552.448 1 1 1z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 11h14v10H5V11z"
            />
          </svg>

          <span>Your medical information is handled securely and confidentially.</span>
        </div>

        {/* CTA */}
        <Link
          href="/"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 active:translate-y-0 sm:mt-8 sm:w-auto"
        >
          Return to Homepage
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
          </svg>
        </Link>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
