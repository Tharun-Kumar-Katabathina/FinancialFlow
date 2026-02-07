type GoalCardProps = {
  title: string;
  progress: number;
  target: string;
  current: string;
};

export default function GoalCard({
  title,
  progress,
  target,
  current
}: GoalCardProps) {
  return (
    <div className="glass rounded-2xl p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="text-xs text-slate/70">
            {current} of {target}
          </p>
        </div>
        <span className="rounded-full bg-ocean/10 px-3 py-1 text-xs font-semibold text-ocean">
          {progress}%
        </span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-mist">
        <div
          className="h-2 rounded-full bg-ocean"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
