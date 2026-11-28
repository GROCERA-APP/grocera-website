import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
  hover?: boolean;
}

const paddingStyles = {
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  padding = "md",
  hover = false,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-neutral-200 bg-white",
        paddingStyles[padding],
        hover &&
          "transition-shadow duration-200 hover:shadow-lg hover:shadow-brand-primary/5",
        className
      )}
    >
      {children}
    </div>
  );
}
