import SectionHeader from "../../components/SectionHeader";
import { insights } from "../../data/mockData";

export default function InsightsPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Insights"
        title="Coaching moments that build momentum"
        subtitle="Behavioral nudges translate your spending patterns into clear next steps."
      />

      <section className="grid gap-4 lg:grid-cols-3">
        {insights.map((insight) => (
          <div key={insight.title} className="glass rounded-2xl p-5 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
              {insight.tag}
            </p>
            <h3 className="mt-3 text-lg font-semibold text-ink">
              {insight.title}
            </h3>
            <p className="mt-2 text-sm text-slate/80">{insight.detail}</p>
            <button className="mt-5 text-xs font-semibold uppercase tracking-wide text-ocean">
              Add reminder
            </button>
          </div>
        ))}
      </section>

      <section className="glass rounded-3xl p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
              Confidence score
            </p>
            <p className="mt-2 text-3xl font-semibold text-ink">82%</p>
            <p className="text-sm text-slate/80">
              Up 9 points after two months of stable cash flow.
            </p>
          </div>
          <div className="rounded-2xl bg-leaf/10 px-4 py-5 text-sm font-semibold text-leaf">
            Low risk this month
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            "We recommend a $40 buffer for weekend events.",
            "Your subscription stack includes 2 rarely used services."
          ].map((tip) => (
            <div
              key={tip}
              className="rounded-2xl border border-white/70 bg-white/60 p-4 text-sm text-slate shadow-soft"
            >
              {tip}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
