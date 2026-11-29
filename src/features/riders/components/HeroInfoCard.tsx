interface HeroInfoCardProps {
  label: string;
  value: string;
}

/** Small white label/value card that floats over the rider hero image. */
export function HeroInfoCard({ label, value }: HeroInfoCardProps) {
  return (
    <div className="bg-white px-4 py-3 text-left sm:px-6 sm:py-4">
      <p className="text-[11px] text-neutral-600 sm:text-sm">{label}</p>
      <p className="mt-1 text-sm text-neutral-900 sm:text-[20px] sm:leading-tight">
        {value}
      </p>
    </div>
  );
}
