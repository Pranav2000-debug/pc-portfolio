"use client";

import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import type { DiagramNode as DiagramNodeData } from "@/lib/types";

const emphasisClass = {
  primary: "stroke-primary text-primary",
  highlight: "stroke-highlight text-highlight",
  default: "stroke-input text-muted-foreground",
} as const;

type DiagramNodeProps = {
  node: DiagramNodeData;
  cx: number;
  cy: number;
  width: number;
  height: number;
  shown: boolean;
  delay: number;
  instant: boolean;
};

export default function DiagramNode({ node, cx, cy, width, height, shown, delay, instant }: DiagramNodeProps) {
  const hidden = { opacity: 0, scale: 0.85 };
  return (
    <m.g
      className={emphasisClass[node.emphasis ?? "default"]}
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={instant ? false : hidden}
      animate={shown ? { opacity: 1, scale: 1 } : hidden}
      transition={{ duration: instant ? 0 : 0.45, delay: shown && !instant ? delay : 0, ease: "easeOut" }}
    >
      <rect
        x={cx - width / 2}
        y={cy - height / 2}
        width={width}
        height={height}
        rx={1.4}
        strokeWidth={0.25}
        className={cn("fill-card", node.emphasis === "highlight" && "fill-background")}
      />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={2.1}
        className="fill-current stroke-none font-mono"
      >
        {node.label}
      </text>
    </m.g>
  );
}
