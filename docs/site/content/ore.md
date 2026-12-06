---
title: ORE mining
description: Proof-of-work ORE v3.1.0 ported to Clawd Chain with a test cORE mint.
---
# ORE mining

ORE v3.1.0 proof-of-work (upstream `regolith-labs/ore` at commit `c89f73e8`, Apache-2.0) ported to Clawd Chain. Page: https://clawdchain.trade/ore. Code: `programs/ore`.

> [!NOTE]
> **Test token only.** cORE has no value. The upgrade authority and initializer are a shared test wallet.

| | Address |
|---|---|
| ORE program | `2QHkgHHPxFUak2MC16QvB6zh7aeKQn1ehEn1sEsTaaCP` |
| Noop program | `EHLnnhgdE1tq4bvLaTUaqs6bbmMMT6q88t1ZxDxLcwts` |
| cORE mint (11 decimals, max supply 5M) | `5e2NA8PVis1QCx3aT5qmdFDW3KFJFnpY7WCf26Ds8XT7` |

Upstream's current line (v3.8.x) replaced hash proof-of-work with a board game, so the port intentionally uses the last PoW line. The noop program exists because upstream's noop is not on Clawd Chain and `mine` uses it for proof authentication.

## Mine

```bash
export KEYPAIR=~/my-wallet.json RPC=https://rpc.clawdchain.trade
clawd-ore open      # create a proof account
clawd-ore mine 3    # one hash per minute (protocol cadence), auto-reset each 5-minute epoch
clawd-ore claim     # proof balance → your cORE token account
```

Build the CLI: `OPENSSL_NO_VENDOR=1 cargo +stable build --release -p clawd-ore-cli` in `programs/ore`. Claim example: [57,344 grains claimed](https://explorer.clawdchain.trade/tx/4ZuZNXZFzfDiz5hSCRasEzxyozZagHwoGVzrZTX8uVNZuPTMDyR8CBcox1h5rfj3FfhfFAyiJejXZTeNkgW5wPJ8).

Not wired yet: boost and stake rewards, and mining CLAWD itself (the program cannot mint the native coin).
