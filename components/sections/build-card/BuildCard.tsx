import type { BuildCard as BuildCardData } from "@/lib/types";
import MorphCard from "./MorphCard";

type BuildCardProps = { data: BuildCardData };

/** Pinned scroll-morph section: tile grows into a card and shrinks back. Static height under reduced motion. */
export default function BuildCard({ data }: BuildCardProps) {
  return (
    <section id="build" data-bg="base" className="h-[280vh] overflow-x-clip max-md:h-[180vh] motion-reduce:h-auto">
      <MorphCard data={data} />
    </section>
  );
}
