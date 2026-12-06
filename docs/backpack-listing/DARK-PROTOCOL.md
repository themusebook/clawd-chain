# Dark Protocol (devnet only)

Context for Backpack reviewers. Dark Protocol is a separate privacy toolkit from the Clawd project. **It runs on Solana devnet only, is unaudited and must not be used with real funds.** It is not deployed on Clawd Chain (both program ids below were checked on the Clawd Chain RPC on 2026-12-06 and are absent there) and nothing is requested from Backpack for it.

## What it offers

- Shielded wallets
- Dark swaps
- TEE (trusted execution environment) dark agents
- x402 private payments
- SAS (Solana Attestation Service) receipts

## Devnet program ids

Checked on Solana devnet on 2026-12-06: both accounts exist and are executable upgradeable programs.

| Program | Devnet id |
|---|---|
| Dark Protocol | `3KWLFYco7T2rUZkzjSSthjHGmbWmo9HAsRmvupDTomGC` |
| Shielded Wallet | `4753b1cCrPzwr7taWWD8yrcM8dc98fTR7wCFdv1TsAbg` |

## npm packages

Checked against the npm registry on 2026-12-06:

| Package | Status |
|---|---|
| `dark-defi` | Published, version 0.2.0 |
| `@openclawdsolana/dark-sdk` | Published, version 0.3.0 |
| `dark-protocol` | Not found on npm (**to verify**) |
| `dark-tee-agents` | Not found on npm (**to verify**) |

## Status and cautions

- Devnet only. Unaudited. Not for real funds. Test tokens only.
- Clawd Chain test CLAWD is a different asset from the Solana mainnet `$CLAWD` community token.
