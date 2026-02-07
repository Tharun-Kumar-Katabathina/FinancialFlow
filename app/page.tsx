import GoalCard from "../components/GoalCard";
import SectionHeader from "../components/SectionHeader";
import StatCard from "../components/StatCard";
import { goals, overviewStats } from "../data/mockData";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Dashboard"
        title="Good afternoon, Priya"
        subtitle="Your spending plan is stable this week. Focus on building your emergency fund with two small transfers."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass rounded-3xl p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
                Weekly check-in
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">
                Balance your flexible spend
              </h2>
              <p className="mt-2 text-sm text-slate/80">
                You still have $185 left in your flexible budget. Planning
                two low-cost meals keeps you on track.
              </p>
            </div>
            <div className="hidden rounded-2xl bg-blush px-4 py-5 text-xs font-semibold uppercase tracking-wide text-slate/80 lg:block">
              3 tasks
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "Schedule bill reminders",
              "Review subscriptions",
              "Plan Friday grocery run"
            ].map((task) => (
              <div
                key={task}
                className="rounded-2xl border border-white/70 bg-white/60 p-4 text-sm text-slate shadow-soft"
              >
                {task}
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
            Savings goals
          </p>
          <div className="mt-4 flex flex-col gap-4">
            {goals.map((goal) => (
              <GoalCard key={goal.title} {...goal} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
