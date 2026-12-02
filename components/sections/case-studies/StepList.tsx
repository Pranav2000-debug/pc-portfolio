import { cn } from "@/lib/utils";
import type { CaseStep } from "@/lib/types";

type StepListProps = {
  steps: CaseStep[];
  /** Step shown at full strength; null keeps every step at full strength. */
  activeStep: number | null;
};

export default function StepList({ steps, activeStep }: StepListProps) {
  return (
    <ol>
      {steps.map((step, i) => {
        const active = activeStep === null || activeStep === i;
        return (
          <li
            key={step.title}
            className={cn(
              "mb-10 transition-opacity duration-300 last:mb-0 lg:mb-0 lg:flex lg:min-h-[70vh] lg:items-center",
              !active && "opacity-30",
            )}
          >
            <div>
              <p className={cn("font-mono text-sm tracking-widest", activeStep === i ? "text-highlight" : "text-muted-foreground")}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h4 className="mt-2 font-heading text-2xl font-bold tracking-tight text-foreground">{step.title}</h4>
              <div className="mt-4 max-w-md space-y-3 text-base text-muted-foreground">
                {step.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
