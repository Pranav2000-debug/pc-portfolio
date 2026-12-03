type HeroMarqueeProps = { items: string[] };

const list = "flex shrink-0 gap-12 pr-12 font-mono text-label tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase";
const item = "flex items-center gap-3.5 before:size-1.5 before:rounded-full before:bg-highlight";

/** Full-bleed frosted strip at the bottom of the hero. The list is doubled so translating -50% loops seamlessly. */
export default function HeroMarquee({ items }: HeroMarqueeProps) {
  return (
    <div className="relative z-2 overflow-hidden border-y border-foreground/10 bg-background/65 py-4 backdrop-blur-[14px] backdrop-saturate-140">
      <div className="hero-marquee-track flex w-max">
        <ul aria-label="Stack" className={list}>
          {items.map((s) => (
            <li key={s} className={item}>
              {s}
            </li>
          ))}
        </ul>
        <ul aria-hidden className={list}>
          {items.map((s) => (
            <li key={s} className={item}>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
