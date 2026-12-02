import Section from "@/components/shared/Section";
import DecodeText from "@/components/shared/DecodeText";
import { Button } from "@/components/ui/button";
import { hero } from "@/lib/data";
import HeroFluid from "./HeroFluid";
import HeroReveal from "./HeroReveal";

const ctaVariants = ["default", "outline", "ghost"] as const;

export default function Hero() {
  return (
    // -mt-16 tucks the hero under the sticky 4rem navbar so the pair fills exactly one viewport
    <Section id="top" className="relative isolate -mt-16 flex min-h-dvh items-center overflow-hidden py-16 lg:py-16">
      <HeroFluid />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-linear-to-r from-background/90 via-background/60 to-background/20 lg:to-transparent"
      />

      <div className="relative z-10 py-12">
        <HeroReveal>
          <p className="font-mono text-sm tracking-widest text-highlight uppercase">{hero.eyebrow}</p>
        </HeroReveal>

        <DecodeText
          as="h1"
          text={hero.headline}
          className="mt-6 max-w-4xl font-heading text-5xl leading-[0.95] font-bold tracking-tighter text-balance text-foreground sm:text-6xl lg:text-7xl xl:text-8xl"
        />

        <HeroReveal delay={0.5}>
          <p className="mt-8 max-w-[60ch] text-lg text-muted-foreground">{hero.subline}</p>
        </HeroReveal>

        <HeroReveal delay={0.65} className="mt-10 flex flex-wrap gap-3">
          {hero.ctas.map((cta, i) => (
            <Button key={cta.label} asChild size="lg" variant={ctaVariants[i] ?? "ghost"}>
              <a
                href={cta.href}
                {...(cta.external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {cta.label}
              </a>
            </Button>
          ))}
        </HeroReveal>

        <HeroReveal delay={0.8}>
          <ul aria-label="Core stack" className="mt-12 flex flex-wrap items-center font-mono text-sm text-muted-foreground">
            {hero.stack.map((item, i) => (
              <li key={item} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden className="mx-3 text-highlight">
                    ·
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
        </HeroReveal>
      </div>
    </Section>
  );
}
