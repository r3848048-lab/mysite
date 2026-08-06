const steps = [
  {
    step: "01",
    title: "Bring your work in",
    body: "Import from Jira, Trello, or a spreadsheet. Fuse maps everything into clean, connected boards in minutes.",
  },
  {
    step: "02",
    title: "Let automations run",
    body: "Set rules once. Fuse routes tasks, nudges owners, and updates status so you stop chasing people.",
  },
  {
    step: "03",
    title: "Ship and measure",
    body: "Watch progress in real time, celebrate wins, and use insights to plan an even better next cycle.",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            How it works
          </span>
          <h2 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
            Up and running in an afternoon
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="font-display text-6xl font-bold text-background/15">
                {s.step}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-background/70">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
