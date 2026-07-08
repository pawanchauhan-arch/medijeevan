import Link from "next/link";
import { Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "../../components/common/container";
import { ROUTES } from "../../constants/routes";
const navigation = [
  { name: "Home", href: ROUTES.HOME },
  { name: "Treatments", href: ROUTES.TREATMENTS },
  { name: "Hospitals", href: ROUTES.HOSPITALS },
  { name: "About", href: ROUTES.ABOUT },
  { name: "Contact", href: ROUTES.CONTACT },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-600 p-2 text-white">
              <Stethoscope className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">MediJeevan</h2>

              <p className="text-xs text-slate-500">
                International Patient Services
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-600"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <Link href={ROUTES.CONTACT}>
            <Button className="hidden lg:inline-flex">
              Get Free Medical Opinion
            </Button>
          </Link>
        </div>
      </Container>
    </header>
  );
}
