import { cn } from "@/lib/utils";
import Container from "./Container";

export type SectionTier = "base" | "alt" | "alt-2";

const tierClass: Record<SectionTier, string> = {
  base: "bg-background",
  alt: "bg-background-alt border-y border-border",
  "alt-2": "bg-background-alt-2 border-y border-border",
};

type SectionProps = {
  id?: string;
  tier?: SectionTier;
  className?: string;
  children: React.ReactNode;
};

export default function Section({ id, tier = "base", className, children }: SectionProps) {
  return (
    <section id={id} data-bg={tier} className={cn("scroll-mt-20 py-20 lg:py-28", tierClass[tier], className)}>
      <Container>{children}</Container>
    </section>
  );
}
