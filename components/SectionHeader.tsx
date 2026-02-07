type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate/70">
        {eyebrow}
      </p>
      <div>
        <h1 className="text-3xl font-semibold text-ink md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate/80">{subtitle}</p>
      </div>
    </div>
  );
}
