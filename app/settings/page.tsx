import SectionHeader from "../../components/SectionHeader";

const preferences = [
  "Weekly spend summary every Monday",
  "Smart alerts at 80% of category budget",
  "Savings round-ups on debit purchases"
];

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        eyebrow="Settings"
        title="Personalize your support"
        subtitle="FinPath adapts to how you budget, communicate, and build healthy money habits."
      />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="glass rounded-3xl p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
            Notification preferences
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {preferences.map((item) => (
              <label
                key={item}
                className="flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3 text-sm text-slate shadow-soft"
              >
                <span>{item}</span>
                <input type="checkbox" className="h-4 w-4 accent-ocean" />
              </label>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate/70">
            Connected accounts
          </p>
          <div className="mt-5 space-y-4">
            {[
              { bank: "Harbor Bank", status: "Last synced 2h ago" },
              { bank: "City Credit Union", status: "Needs re-authentication" }
            ].map((account) => (
              <div
                key={account.bank}
                className="rounded-2xl border border-white/70 bg-white/70 p-4 text-sm text-slate shadow-soft"
              >
                <p className="font-semibold text-ink">{account.bank}</p>
                <p className="text-xs text-slate/70">{account.status}</p>
                <button className="mt-3 text-xs font-semibold uppercase tracking-wide text-ocean">
                  Manage
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
