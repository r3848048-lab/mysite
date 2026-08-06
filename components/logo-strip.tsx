const logos = ["Nova", "Lumen", "Payload", "Orbit", "Kindred", "Verdant"]

export function LogoStrip() {
  return (
    <section className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by fast-moving teams everywhere
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {logos.map((name) => (
            <span
              key={name}
              className="font-display text-2xl font-bold tracking-tight text-foreground/40"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
