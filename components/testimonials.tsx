const testimonials = [
  {
    quote:
      "Fuse replaced three tools for us. Our team finally has one source of truth and we ship weekly instead of monthly.",
    name: "Maya Chen",
    role: "Head of Product, Nova",
    tone: "bg-brand text-brand-foreground",
  },
  {
    quote:
      "The AI routing alone saves our leads hours every week. Work just lands where it's supposed to.",
    name: "Diego Martins",
    role: "Eng Manager, Orbit",
    tone: "bg-accent text-accent-foreground",
  },
  {
    quote:
      "Onboarding a new hire used to take days of setup. With templates in Fuse it's a five-minute job.",
    name: "Priya Raman",
    role: "Ops Lead, Verdant",
    tone: "bg-coral text-coral-foreground",
  },
]

const stats = [
  { value: "12k+", label: "Active teams" },
  { value: "40%", label: "Faster delivery" },
  { value: "4.9/5", label: "Average rating" },
  { value: "99.9%", label: "Uptime" },
]

export function Testimonials() {
  return (
    <section id="customers" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-brand">
          Customers
        </span>
        <h2 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
          Teams get more done with Fuse
        </h2>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className={`flex flex-col rounded-2xl p-7 ${t.tone}`}
          >
            <blockquote className="text-pretty text-lg font-medium leading-relaxed">
              {`"${t.quote}"`}
            </blockquote>
            <figcaption className="mt-6">
              <div className="font-display font-bold">{t.name}</div>
              <div className="text-sm opacity-80">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card p-8 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-4xl font-bold text-brand md:text-5xl">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
