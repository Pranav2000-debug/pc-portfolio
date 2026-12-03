import ExternalLink from "@/components/shared/ExternalLink";
import Magnetic from "@/components/shared/Magnetic";
import WarpName from "@/components/effects/WarpName";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { hero } from "@/lib/data";
import HeroFluid from "./HeroFluid";
import HeroMarquee from "./HeroMarquee";
import "./hero.css";

const ctaClass = "h-12 rounded-full px-6 text-small";
const outlineClass = "bg-transparent hover:bg-foreground hover:text-background";

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-background">
      <HeroFluid />

      <div className="relative z-1 px-(--gutter)">
        <WarpName
          lines={hero.nameLines}
          className="hero-name font-heading text-display font-bold"
          lineClassNames={["overflow-hidden pb-[0.04em]", "overflow-hidden pb-[0.04em] md:pl-[12vw]"]}
        />

        <div className="hero-meta mt-[5vh] mb-[7vh] grid grid-cols-1 items-start gap-y-6 md:grid-cols-12 md:gap-x-4">
          <div className="md:col-span-5">
            <p className="font-heading text-title font-semibold text-foreground">{hero.role}</p>
            <p className="mt-4 flex items-center gap-2 font-mono text-label tracking-[0.14em] text-muted-foreground uppercase">
              <span aria-hidden className="size-[7px] rounded-full bg-highlight shadow-[0_0_10px_var(--highlight)]" />
              {hero.now}
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-6">
            <p className="max-w-[46ch] text-lead text-muted-foreground">
              {hero.pitch.map((seg, i) =>
                seg.em ? (
                  <em key={i} className="font-medium text-foreground not-italic">
                    {seg.text}
                  </em>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-7 md:col-start-6">
            {hero.ctas.map((cta, i) => (
              <Magnetic key={cta.label}>
                <Button
                  asChild
                  variant={i === 0 ? cta.variant : "outline"}
                  className={cn(ctaClass, i > 0 && outlineClass)}
                >
                  {cta.external ? (
                    <ExternalLink href={cta.href} data-cursor="link">
                      {cta.label}
                    </ExternalLink>
                  ) : (
                    <a href={cta.href} data-cursor="link">
                      {cta.label}
                    </a>
                  )}
                </Button>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>

      <HeroMarquee items={hero.stack} />
    </section>
  );
}
