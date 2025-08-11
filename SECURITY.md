# Security notes — Fluxline

What the sortation program and its verification harness enforce, what they omit,
and how to deploy them. Read with
[engine/docs/04-safety.md](engine/docs/04-safety.md). Safety and security are
separate topics; both are stated plainly.

## Scope

The repository ships a Structured Text line program, an offline model of the
warehouse-request logic, a Modbus digital twin, a browser **simulation**
(repository root), and a **request tester** (`engine/sim/workbench.py`, port
8092). The intended threat model is a workstation on loopback, not a production
factory network.

## What is enforced

- **Workbench bearer-token gate** (`FLUXLINE_TOKEN`). When set,
  every route except `/health`, `/ready`, `/metrics`, and the page itself
  answers 401 without `Authorization: Bearer …`, compared with
  `hmac.compare_digest`. The page asks for the token on the first refusal
  and keeps it in `sessionStorage` for the tab's life only.
- **A per-client rate limit** (`FLUXLINE_RATE_LIMIT`, default 600 per
  minute) and **a body cap** (`FLUXLINE_MAX_BODY`, default 1 MiB), refused
  before the body is read.
- **Strict input handling.** Scan requests are field-whitelisted; a bad
  count, class, or cell is refused with words. The page never writes to
  disk.
- **Escaped output everywhere** in the request tester page.

## What it leaves out

- **No authentication on the twin** (`sim/twin.py`, port 1502). Modbus TCP
  carries no authentication in the protocol, and the twin adds none. It is
  a test rig: bind it to the loopback and never to a plant network.
- **No authentication on the OpenPLC runtime path.** The runtime's own
  admin UI and Modbus server are its project's posture, not this one; the
  commissioning guide says to change the default login before anything
  touches a network.
- **No TLS anywhere in the harness.** Plain HTTP and plain Modbus.
- **No user identity, no audit trail, no persistence.** The host block
  model resets with every page open; the twin's records live in memory
  until the process ends.

## Deployment guidance

Everything here defaults to the loopback. The commissioning gate
(`sim/commissioning.py`) and the shift report (`sim/shift_report.py`)
refuse with the exact doc section that fixes it when the runtime is not
reachable; they never guess. For a wider bench: set `FLUXLINE_TOKEN`, keep
the twin on `127.0.0.1`, and put the runtime behind the plant's own
controls.

## Provenance

`engine/sim/figures/hostblock.json` ships with a `MANIFEST` checksum
(`sha256sum -c`). Regenerate from committed bytes (`git cat-file -p
HEAD:<path> | sha256sum`) when line endings differ by platform.

## Reporting

Open a private security advisory or issue in this repository with reproduction
steps and environment details. These notes describe the repository posture;
they are not a certification or guarantee.
