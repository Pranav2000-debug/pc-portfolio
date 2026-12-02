"use client";

import * as m from "motion/react-m";
import { useReducedMotion } from "motion/react";
import type { Diagram } from "@/lib/types";
import DiagramNode from "./DiagramNode";

const STEPS = 4;
const VIEW_H = 60;
const NODE_H = 6.6;
const toY = (y: number) => y * 0.7 - 5;
const nodeWidth = (label: string) => label.length * 1.27 + 3.2;

type ArchitectureDiagramProps = {
  diagram: Diagram;
  /** Last step whose nodes are visible, 0 to 3; -1 draws nothing. */
  activeStep: number;
  /** Draw nodes one after another (mobile enter-view) instead of per-step pairs. */
  sequential?: boolean;
};

export default function ArchitectureDiagram({ diagram, activeStep, sequential = false }: ArchitectureDiagramProps) {
  const reduce = !!useReducedMotion();
  const step = reduce ? STEPS - 1 : activeStep;
  const perStep = diagram.nodes.length / STEPS;
  const stepOf = (index: number) => Math.floor(index / perStep);
  const delayOf = (index: number) => (sequential ? index * 0.2 : (index % perStep) * 0.25);

  const byId = new Map(diagram.nodes.map((n, i) => [n.id, { node: n, index: i }]));
  const edges = diagram.edges.flatMap(([from, to]) => {
    const a = byId.get(from);
    const b = byId.get(to);
    if (!a || !b) return [];
    const index = Math.max(a.index, b.index);
    const d = `M ${a.node.x} ${toY(a.node.y)} L ${b.node.x} ${toY(b.node.y)}`;
    return [{ key: `${from}-${to}`, d, index }];
  });

  const label = `Architecture: ${diagram.nodes.map((n) => n.label).join(" to ")}`;

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card/40 p-2 sm:p-4 lg:overflow-visible">
      <div className="[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1px)] [background-size:20px_20px]">
        <svg
          role="img"
          aria-label={label}
          viewBox={`0 0 100 ${VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="block min-w-[600px] w-full overflow-visible lg:min-w-0"
        >
          {edges.map((e) => {
            const shown = step >= stepOf(e.index);
            return (
              <m.path
                key={e.key}
                d={e.d}
                fill="none"
                strokeWidth={0.25}
                strokeLinecap="round"
                className="stroke-input"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                animate={shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.6,
                  delay: shown && !reduce ? delayOf(e.index) + 0.3 : 0,
                  ease: "easeInOut",
                }}
              />
            );
          })}
          {diagram.nodes.map((node, i) => (
            <DiagramNode
              key={node.id}
              node={node}
              cx={node.x}
              cy={toY(node.y)}
              width={nodeWidth(node.label)}
              height={NODE_H}
              shown={step >= stepOf(i)}
              delay={delayOf(i)}
              instant={reduce}
            />
          ))}
          {!reduce &&
            edges
              .filter((e) => stepOf(e.index) === step)
              .map((e) => (
                <m.g
                  key={`${e.key}-${step}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: delayOf(e.index) + 0.9 }}
                >
                  <circle r={0.9} className="fill-highlight">
                    <animateMotion dur="2s" repeatCount="indefinite" path={e.d} />
                  </circle>
                </m.g>
              ))}
        </svg>
      </div>
    </div>
  );
}
