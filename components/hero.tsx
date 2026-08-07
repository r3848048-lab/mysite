import Link from "next/link"
import { ArrowRight, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative color field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 85% 0%, oklch(0.88 0.2 125 / 0.35), transparent 60%), radial-gradient(55% 50% at 0% 15%, oklch(0.53 0.25 290 / 0.28), transparent 55%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 md:px-6 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand">
            <Sparkles className="size-4" />
            AI yordamida biznesingizni rivojlantiring
          </span>

          <h1 className="mt-6 text-balance font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            Biznesingizni internetda
            <span className="relative ml-2 whitespace-nowrap text-brand">
              rivojlantiring
              <svg
                aria-hidden
                viewBox="0 0 200 20"
                className="absolute -bottom-2 left-0 h-3 w-full text-accent"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14 C 50 4, 150 4, 198 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Restoran, fast food, kafe va do‘koningizni bitta qulay platformada
            taniting. Mijozlar sizni oson topadi va siz bilan bog‘lanadi.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 bg-brand px-7 text-base font-semibold text-brand-foreground hover:bg-brand/90"
            >
              <Link href="/add-business">
                Biznesingizni qo‘shing
                <ArrowRight className="size-5" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-2 px-7 text-base font-semibold"
            >
              <Link href="/contact">Bog‘lanish</Link>
            </Button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="flex text-accent-foreground">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </div>

            <span>Biznesingizni rivojlantirish uchun qulay platforma</span>
          </div>
        </div>

        {/* Product preview */}
        <div className="relative mx-auto mt-14 max-w-5xl md:mt-20">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand/20 via-accent/20 to-coral/20 blur-2xl" />

          <div className="overflow-hidden rounded-3xl border-2 border-foreground/10 bg-card shadow-2xl">
            <img
              src="/product-dashboard.png"
              alt="Biznes boshqaruv paneli"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

0

