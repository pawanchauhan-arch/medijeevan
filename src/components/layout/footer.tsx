import Link from "next/link";

import { Container } from "../../components/common/container";

export function Footer() {
  return (
    <footer className="border-t bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold text-white">
              MediCare India
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Helping international patients connect with trusted hospitals
              and specialists across India.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">Home</Link>
              </li>

              <li>
                <Link href="/about">About</Link>
              </li>

              <li>
                <Link href="/treatments">Treatments</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">
              Treatments
            </h4>

            <ul className="space-y-2 text-sm">
              <li>Kidney Transplant</li>
              <li>Heart Surgery</li>
              <li>Cancer Treatment</li>
              <li>Orthopedic Surgery</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">
              Contact
            </h4>

            <p className="text-sm">
              📧 info@medicareindia.com
            </p>

            <p className="mt-2 text-sm">
              📞 +91 98765 43210
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} MediCare India. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}