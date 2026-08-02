const STATS = [
  { value: "12,400+", label: "Patients treated" },
  { value: "8", label: "In-house specialists" },
  { value: "4.9 / 5", label: "Average patient rating" },
  { value: "2 branches", label: "Downtown & Garden Heights" },
];

export function StatsBar() {
  return (
    <section className="border-y border-ink/5 bg-ink">
      <div className="container-clinic grid grid-cols-2 gap-6 py-10 sm:grid-cols-4 sm:py-12">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-2xl font-semibold text-porcelain sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 font-body text-xs text-porcelain/60 sm:text-sm">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
