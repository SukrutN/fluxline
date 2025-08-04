import type { WalkRow, Who } from "@/lib/hosted";

export const WHO_LABEL: Record<Who, string> = {
  host: "Warehouse",
  line: "PLC",
  belt: "Line",
};

/** Example-run timeline. Keep in sync with PLAIN_WALK in the workbench. */
export const WALKTHROUGH_PLAIN: string[] = [
  "Warehouse asks: send the next box to the regular lane (L01).",
  "PLC takes request 8 and waits for the scale (LC-04).",
  "Box 8 reaches the scale. It is 165 mm or taller, so it is oversize.",
  "PLC overrides the request and sends the box to the oversize lane (L03).",
  "Oversize gate L03 opens, and the box leaves the belt.",
  "Warehouse asks: send the next box to the steel lane (L02).",
  "PLC takes request 12.",
  "A metal box reaches the scale. Steel belongs on L02.",
  "PLC accepts the request and sends the box to L02.",
  "Steel gate L02 opens, and the box leaves the belt.",
];

export function plainWalkthroughRow(_row: WalkRow, index: number): string {
  return WALKTHROUGH_PLAIN[index] ?? _row.what;
}
