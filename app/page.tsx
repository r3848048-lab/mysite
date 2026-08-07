import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { LogoStrip } from "@/components/logo-strip"
import { Features } from "@/components/features"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { CtaFooter } from "@/components/cta-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <Hero />
      <LogoStrip />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CtaFooter />
    </main>
  )
}

0

