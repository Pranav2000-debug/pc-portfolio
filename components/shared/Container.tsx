import { cn } from "@/lib/utils";

export default function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("w-full px-(--gutter)", className)} {...props} />;
}
