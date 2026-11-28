import { cn } from "@/lib/cn";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  /** Remove default top/bottom padding */
  noPadding?: boolean;
}

/**
 * Consistent page wrapper with max-width and padding.
 */
export function PageShell({ children, className, noPadding }: PageShellProps) {
  return (
    <main
      className={cn(
        "mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8",
        !noPadding && "py-12 sm:py-16 lg:py-20",
        className
      )}
    >
      {children}
    </main>
  );
}
