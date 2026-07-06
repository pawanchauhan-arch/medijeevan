import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export function Section({
  children,
  className,
}: Readonly<SectionProps>) {
  return (
    <section className={cn("py-16 md:py-20 lg:py-24", className)}>
      {children}
    </section>
  );
}