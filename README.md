# Fluxline

Live site: https://sukrutn.github.io/fluxline/

[![CI](https://github.com/SukrutN/fluxline/actions/workflows/ci.yml/badge.svg)](https://github.com/SukrutN/fluxline/actions/workflows/ci.yml)

Fluxline is a warehouse sorting line. Boxes ride a belt, four sensors measure each box, and the line pushes it into a lane. This repo has two matching pieces: a browser simulation you can run, and a PLC program in Structured Text for OpenPLC that uses the same rules.

A warehouse system can ask the PLC to send the next box to a lane. The PLC still measures the box. If the request is wrong, the PLC ignores it and uses the measured lane.

**Example run:** 20 boxes, 12 warehouse requests. On request 8 the warehouse asked for the regular lane (L01). The box was too tall, so the PLC sent it to the oversize lane (L03) instead.

## How a box is sorted

The lane is chosen at the scale (LC-04), in this order:

```
height ≥ 165 mm                 →  L03 (oversize)
steel detected                  →  L02 (steel)
weight < 2 kg or > 12 kg        →  RJ (reject)
otherwise                       →  L01 (regular)
```

## What’s in the repo

| Path | Role |
|------|------|
| `src/` | Browser simulation: live line, stats, recorded warehouse requests |
| `engine/program/` | PLC program in Structured Text |
| `engine/sim/` | Digital twin, request-logic model, and tester on port 8092 |
| `engine/docs/` | Wiring, Modbus map, setup, safety, architecture |

## Documentation

| Document | Contents |
|----------|----------|
| [engine/docs/01-io-map.md](engine/docs/01-io-map.md) | Sensors, solenoids, lamps |
| [engine/docs/02-register-map.md](engine/docs/02-register-map.md) | Modbus registers |
| [engine/docs/03-commissioning.md](engine/docs/03-commissioning.md) | Upload the program, run the twin, go live |
| [engine/docs/04-safety.md](engine/docs/04-safety.md) | What the software E-stop is, and is not |
| [engine/docs/05-architecture.md](engine/docs/05-architecture.md) | Scan model, sorting rules, how the site relates |
| [engine/docs/06-host-block.md](engine/docs/06-host-block.md) | Warehouse request registers and the example run |
| [SECURITY.md](SECURITY.md) | Threat model for the local tools |
| [CONTRIBUTING.md](CONTRIBUTING.md) | PR workflow and copy voice |

## Run the site

```bash
npm install
npm run build
npm run dev    # http://localhost:3000
```

On the line view: `Space` starts or stops the belt, `X` is the emergency stop, `R` resets after a fault.

## Run the request tester

```bash
cd engine
python sim/workbench.py    # http://localhost:8092
```

This page lets you send warehouse requests to the same PLC logic and replay the example run. It does not need a real PLC.

## Stack

Next.js, React 19, Canvas 2D, TypeScript. The line runs in the browser. The public site is not connected to a factory PLC.

## References

- IEC 61131-3:2025 — Structured Text target on OpenPLC Runtime
- Modbus Application Protocol Specification V1.1b3 — holding registers used by the warehouse interface
- Nakajima, *Introduction to TPM* — OEE (availability × performance × quality)

## Media

`public/media/hero-loop.mp4` — ethiack.com (demo rights with originator).

## License

MIT — [LICENSE](LICENSE).
