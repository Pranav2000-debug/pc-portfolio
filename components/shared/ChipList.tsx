import Chip from "@/components/shared/Chip";
import { cn } from "@/lib/utils";

type ChipListProps = {
  items: string[];
  label: string;
  className?: string;
};

export default function ChipList({ items, label, className }: ChipListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}
