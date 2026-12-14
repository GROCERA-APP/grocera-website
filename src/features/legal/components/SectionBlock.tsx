import { cn } from "@/lib/cn";
import type { LegalSection } from "@/types";

interface SectionBlockProps {
  section: LegalSection;
  uppercaseTitle?: boolean;
  numberSuffix?: string;
}

export function SectionBlock({
  section,
  uppercaseTitle = true,
  numberSuffix = "",
}: SectionBlockProps) {
  return (
    <section id={section.id} className="scroll-mt-12">
      <h2
        className={cn(
          "flex items-baseline gap-2 font-sans text-lg font-bold tracking-tight text-neutral-900 sm:text-[19px]",
          uppercaseTitle && "gap-2.5 uppercase"
        )}
      >
        <span className="font-normal text-neutral-400">
          {section.number}
          {numberSuffix}
        </span>
        <span>{section.title}</span>
      </h2>
      <div className="mt-3.5 space-y-3.5">
        {section.content.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-neutral-600">
            {paragraph}
          </p>
        ))}

        {section.metaLines && section.metaLines.length > 0 && (
          <div className="text-sm leading-relaxed text-neutral-600">
            {section.metaLines.map((line) => (
              <p key={line.label}>
                {line.label}: {line.value}
              </p>
            ))}
          </div>
        )}

        {section.bullets &&
          section.bullets.length > 0 &&
          (section.listType === "number" ? (
            <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-neutral-600">
              {section.bullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          ) : (
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-600">
              {section.bullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ))}

        {section.afterContent &&
          section.afterContent.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-neutral-600">
              {paragraph}
            </p>
          ))}

        {section.action && (
          <p className="break-words text-sm leading-relaxed text-neutral-600">
            {section.action.prefix}
            <a
              href={section.action.href}
              className="font-medium text-brand-primary underline decoration-brand-primary/50 underline-offset-2 transition-colors hover:text-brand-dark hover:decoration-brand-dark"
            >
              {section.action.linkLabel}
            </a>
            {section.action.suffix}
          </p>
        )}

        {section.closing && (
          <p className="text-sm leading-relaxed text-neutral-600">
            {section.closing}
          </p>
        )}
      </div>
    </section>
  );
}
