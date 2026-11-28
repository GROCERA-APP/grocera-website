import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {subtitle && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-primary">
          {subtitle}
        </p>
      )}
      <h2 className="font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-900 sm:text-4xl lg:text-[48px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-neutral-600">
          {description}
        </p>
      )}
    </div>
  );
}
