import SectionHeader from "../../components/SectionHeader";
import { budgetCategories } from "../../data/mockData";

export default function BudgetPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Budget"
        title="Plan with confidence"
        subtitle="FinPath helps you balance essentials, flexibility, and progress toward goals in one view."
      />

      <section className="glass rounded-3xl p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
              Monthly allocation
            </p>
            <p className="mt-2 text-2xl font-semibold text-ink">$2,730</p>
            <p className="text-sm text-slate/80">
              72% essentials · 18% flexibility · 10% savings
            </p>
          </div>
          <button className="rounded-full bg-ocean px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
            Adjust plan
          </button>
        </div>

        <div className="mt-6 grid gap-3">
          {budgetCategories.map((category) => (
            <div
              key={category.name}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/70 px-4 py-3 text-sm text-slate shadow-soft"
            >
              <div>
                <p className="font-semibold text-ink">{category.name}</p>
                <p className="text-xs text-slate/70">
                  Planned {category.planned}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-ink">{category.actual}</p>
                <p className="text-xs text-slate/70">Actual spend</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Set category guardrails",
            detail:
              "Create alerts when spending approaches the 80% threshold."
          },
          {
            title: "Share budget with partner",
            detail: "Sync recurring bills and align on savings goals."
          }
        ].map((card) => (
          <div key={card.title} className="glass rounded-2xl p-5 shadow-soft">
            <p className="text-sm font-semibold text-ink">{card.title}</p>
            <p className="mt-2 text-sm text-slate/80">{card.detail}</p>
            <button className="mt-4 text-xs font-semibold uppercase tracking-wide text-ocean">
              Add to plan
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
