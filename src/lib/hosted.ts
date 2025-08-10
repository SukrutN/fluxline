/** Hosted-line figures from `engine/sim/figures/hostblock.json` (see `hosted.test.ts`). */
import bench from "../../engine/sim/figures/hostblock.json" with { type: "json" }

export type VerdictState = "accepted" | "vetoed" | "refused" | "expired"
export type Writer = "host" | "line"
export type Who = "host" | "line" | "belt"

export type Bucket = {
  fromMs: number
  label: string
  count: number
}

export type Sample = {
  id: string
  kind: "standard" | "metal" | "tall"
  state: VerdictState
  ask: number
  gate: number
  releaseToVerdictMs: number
  verdictToDivertMs: number
  releaseToDivertMs: number
}

export type RegisterRow = {
  addr: string
  name: string
  role: string
  writer: Writer
  value: number
  note: string
}

export type WalkRow = {
  tS: number
  who: Who
  what: string
}

/** The shift the bench scripted (meta in the JSON), named in the page's typography. */
export const ENGINE = "sim/hostblock.py, the offline reference model of the ST host block"
export const SCAN_MS = bench.meta.scan_ms
export const BELT_MMS = bench.meta.belt_mms
export const PIECES = bench.meta.pieces
export const RELEASES = bench.meta.releases
export const WATCHDOG_S = bench.meta.watchdog_s
export const LAW =
  "height >= 165 mm to L03 (oversize); metal to L02 (steel loop); weight outside 2 to 12 kg to RJ (reject); else L01 (approved)"
export const LATENCY_NOTE =
  "release to verdict: host write to LC-04 word (scan-exact). verdict to divert: belt ride at 120 mm/s."

/** Release→divert latency, bucketed by the bench's width across the seeded shift. */
export const LATENCY_KIND = bench.latency.kind
export const BUCKET_MS = bench.latency.bucket_ms
export const BUCKETS: Bucket[] = bench.latency.buckets.map((bucket) => ({
  fromMs: bucket.from_ms,
  label: `${bucket.from_ms / 1000} to ${bucket.from_ms / 1000 + 1} s`,
  count: bucket.count,
}))
export const MIN_MS = bench.latency.min_ms
export const MAX_MS = bench.latency.max_ms
export const MEAN_MS = bench.latency.mean_ms

/** One row per released piece, in command order. The veto is box-08. */
export const SAMPLES: Sample[] = bench.latency.samples.map((sample) => ({
  id: sample.id,
  kind: sample.kind as Sample["kind"],
  state: sample.state as VerdictState,
  ask: sample.ask,
  gate: sample.gate,
  releaseToVerdictMs: sample.release_to_verdict_ms,
  verdictToDivertMs: sample.verdict_to_divert_ms,
  releaseToDivertMs: sample.release_to_divert_ms,
}))

/** The bench scripted no refusals and no expiries; absence is the zero. */
export const VERDICTS: Record<Exclude<VerdictState, "refused" | "expired">, number> = {
  accepted: bench.verdicts.accepted,
  vetoed: bench.verdicts.vetoed,
}

/**
 * The editorial notes the register table shows: the bench's prose set in
 * the page's typography. The wire data beside them (addr, name, writer,
 * value) is the bench's own, read from the figure above.
 */
const REGISTER_NOTES: Record<string, string> = {
  STATE: "Line stayed running for the whole example",
  ALARM: "Warehouse-timeout alarm did not trip",
  HOST_WATCHDOG: "Timeout limit 5 s (program clamps 1 to 60 s)",
  HB_HOST: "Warehouse heartbeat, increments every scan",
  CMD_SEQ: "Last request number from the warehouse (12)",
  CMD_CODE: "Code 1 means the warehouse picked the lane",
  CMD_GATE: "Warehouse asked for lane 2 (L02) on the last request",
  CMD_CLASS: "Warehouse class claim; 0 means none",
  ACK_SEQ: "Last request number the PLC answered (12)",
  ACK_STATE: "Last answer was accepted (1)",
  ACK_GATE: "Box went to lane 2 (L02)",
  ACK_CLASS: "Scale saw class 2 (metal)",
  HOST_STATE: "Warehouse online; override bit set after box 8",
  IN_FLIGHT: "No boxes between sensors at the end of the run",
  HOST_ACKS: "Twelve requests answered since boot",
}

/**
 * The human role each register plays, shown ahead of its wire name. The
 * wire data (name, address, writer, value) stays exactly as the bench
 * printed it; anything unmapped falls back to the wire name, so a
 * register added by a future bench run can never render with an empty
 * label.
 */
const REGISTER_ROLES: Record<string, string> = {
  STATE: "Line state",
  ALARM: "Alarm word",
  HOST_WATCHDOG: "Warehouse timeout",
  HB_HOST: "Heartbeat",
  CMD_SEQ: "Request number",
  CMD_CODE: "Request type",
  CMD_GATE: "Requested lane",
  CMD_CLASS: "Requested type",
  ACK_SEQ: "Reply number",
  ACK_STATE: "Reply result",
  ACK_GATE: "Lane used",
  ACK_CLASS: "Measured type",
  HOST_STATE: "Warehouse status",
  IN_FLIGHT: "Boxes on the belt",
  HOST_ACKS: "Requests answered",
}

/**
 * The host block's wire words at shift end: the contract, with the
 * values the seeded shift left behind. Locators on the wire; the ST
 * program sees them at +100.
 */
export const REGISTERS: RegisterRow[] = bench.registers.map((register) => {
  const name = register.name.toUpperCase()
  return {
    addr: register.addr,
    name,
    role: REGISTER_ROLES[name] ?? name,
    writer: register.writer as Writer,
    value: register.value,
    note: REGISTER_NOTES[name] ?? register.note,
  }
})

/**
 * Scan-ordered excerpt of the seeded shift: the veto (a tall piece
 * asked for L01, and the law took it to L03 anyway), then a clean ask
 * the floor honored. Times are shift seconds. The bench's narration,
 * with its ASCII arrows and dashes set for the page.
 */
const set = (text: string) => text.replaceAll(" -> ", " to ")

export const WALKTHROUGH: WalkRow[] = bench.walkthrough.map((row) => ({
  tS: row.t_s,
  who: row.who as Who,
  what: set(row.what),
}))

/** Total released pieces across all buckets, so the histogram cannot lose one. */
export function bucketTotal(rows: Bucket[]): number {
  return rows.reduce((sum, b) => sum + b.count, 0)
}

/** Formats a latency in milliseconds as seconds, one decimal. */
export function asSeconds(ms: number): string {
  return `${(ms / 1000).toFixed(2)} s`
}
