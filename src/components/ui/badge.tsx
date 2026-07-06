import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700",
        className
      )}
    >
      {children}
    </span>
  );
}