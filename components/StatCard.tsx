type StatCardProps = {
  label: string;
  value: string;
  delta: string;
};

export default function StatCard({ label, value, delta }: StatCardProps) {
  return (
    <div className="glass flex flex-col gap-3 rounded-2xl p-5 shadow-soft">
      <p className="text-xs uppercase tracking-widest text-slate/70">{label}</p>
      <div className="flex items-end justify-between">
        <p className="text-2xl font-semibold text-ink">{value}</p>
        <span className="rounded-full bg-leaf/10 px-3 py-1 text-xs font-semibold text-leaf">
          {delta}
        </span>
      </div>
    </div>
  );
}
