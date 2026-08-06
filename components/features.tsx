import {
  Boxes,
  GitBranch,
  LineChart,
  MessagesSquare,
  Workflow,
  Zap,
} from "lucide-react"

const features = [
  {
    icon: Workflow,
    title: "Visual workflows",
    body: "Drag tasks across boards, timelines, and calendars. Everyone sees the plan at a glance.",
    tone: "brand",
  },
  {
    icon: Zap,
    title: "AI task routing",
    body: "Fuse reads incoming work and assigns it to the right person automatically.",
    tone: "lime",
  },
  {
    icon: MessagesSquare,
    title: "Threads in context",
    body: "Discuss work where it lives. No more digging through scattered chat channels.",
    tone: "coral",
  },
  {
    icon: LineChart,
    title: "Live insights",
    body: "Track velocity, workload, and progress with dashboards that update in real time.",
    tone: "brand",
  },
  {
    icon: GitBranch,
    title: "Deep integrations",
    body: "Connect GitHub, Figma, and Slack so updates flow both ways without copy-paste.",
    tone: "coral",
  },
  {
    icon: Boxes,
    title: "Reusable templates",
    body: "Spin up sprints, launches, and onboarding in seconds with proven templates.",
    tone: "lime",
  },
]

const toneStyles: Record<string, string> = {
  brand: "bg-brand/10 text-brand",
  lime: "bg-accent/40 text-accent-foreground",
  coral: "bg-coral/15 text-coral",
}

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-widest text-brand">
          Everything in one place
        </span>
        <h2 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
          One workspace. Every part of the work.
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          Stop switching between six tools. Fuse pulls planning, execution, and
          communication together so nothing slips through the cracks.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
          >
            <span
              className={`flex size-12 items-center justify-center rounded-xl ${toneStyles[f.tone]}`}
            >
              <f.icon className="size-6" strokeWidth={2.2} />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
