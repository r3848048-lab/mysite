import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerCols = [
  { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Resources", links: ["Docs", "Community", "Templates", "Status"] },
]

export function CtaFooter() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-16 text-center text-brand-foreground md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-0 opacity-40"
            style={{
              background:
                "radial-gradient(50% 60% at 80% 10%, oklch(0.88 0.2 125 / 0.6), transparent 60%), radial-gradient(45% 55% at 10% 90%, oklch(0.68 0.2 25 / 0.5), transparent 60%)",
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-4xl font-bold tracking-tight md:text-5xl">
              Ready to move faster together?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-pretty text-lg text-brand-foreground/80">
              Join 12,000+ teams shipping better work with Fuse. Free to start,
              no credit card required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 bg-background px-7 text-base font-semibold text-foreground hover:bg-background/90"
              >
                Start free
                <ArrowRight className="size-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-2 border-brand-foreground/30 bg-transparent px-7 text-base font-semibold text-brand-foreground hover:bg-brand-foreground/10"
              >
                Book a demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a href="#" className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
                  <Zap className="size-5" strokeWidth={2.5} />
                </span>
                <span className="font-display text-xl font-bold tracking-tight">
                  Fuse
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                The vibrant workspace that keeps your whole team in sync — from
                first idea to shipped work.
              </p>
            </div>
            {footerCols.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-bold uppercase tracking-wide">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row">
            <p>{`\u00A9 ${new Date().getFullYear()} Fuse Labs, Inc. All rights reserved.`}</p>
            <div className="flex gap-6">
              <a href="#" className="transition-colors hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Terms
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
