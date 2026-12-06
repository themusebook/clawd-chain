# Backpack submission checklist

Nothing has been submitted. This is what the owner needs to do, in order.

## Where to submit (documented by Backpack)

- **Collaboration & Integration Application Form** (Airtable): https://airtable.com/appzUl7DuSHXwdOIh/pag882i6yBlVVLerW/form
  Linked from https://support.backpack.exchange/wallet/actions/collaboration-application-form. Backpack says to describe the project's goals, unique aspects and relevant documentation, then wait for their follow-up.
- Backpack's docs say they do **not** publish criteria or a separate process for adding a new SVM network or token to Backpack Wallet. Precedent: Backpack Wallet lists third-party SVM networks (Eclipse, Sonic, Gorbagana testnet, Fogo, per [Add Network](https://support.backpack.exchange/wallet/actions/add-network)). Gorbagana was added natively on mobile first ([announcement](https://www.reddit.com/r/Backpack_official/comments/1lg8k7h/gorbagana_testnet_now_natively_supported_on/)). Native listing is Backpack's decision; the form is the only intake found.
- Not applicable: the Backpack **Exchange** token listing application. It covers exchange listings, not Wallet networks.
- Not needed: `coral-xyz/token-list` (archived/EOL). Backpack reads Metaplex Token Metadata for SPL tokens ([repo README](https://github.com/coral-xyz/token-list)).
- Works today without approval: users add `https://rpc.clawdchain.trade` as a custom RPC ([ONBOARDING.md](ONBOARDING.md)).

## Before you submit (owner decisions)

- [x] Faucet amount: live is 6,942; the repo, README, API/MCP text and pages now say 6,942 (redeploy `api/`, `faucet/` and `explorer/` for the live MCP and pages to match).
- [ ] `https://clawdchain.trade/docs` still 404s; link https://clawdchain.trade/sdk instead. The OpenAPI text is fixed in the repo (live after redeploy of `api/`).
- [ ] Add and confirm public community links (Discord/Telegram/support email) or leave them out. Confirm `@clawddevs` as the X account.
- [ ] The Anchor layer is described only as "in development"; add details when you want them public.
- [x] No "one of the first to run Alpenglow" claim: Alpenglow went live on Solana mainnet on 2026-10-21, a day before this chain's genesis.
- [x] Contact for the form: Cheshireterminal@gmail.com (confirmed by the owner).
- [ ] Merge this PR so the logo and metadata raw URLs resolve, then switch `logoURI` in `token/clawd.token.json` and `image` in `token/clawd.offchain-metadata.json` to the PNG raw URL (Backpack renders raster images more reliably than SVG; this is a general practice, not a Backpack requirement).
- [ ] Re-run `bash docs/backpack-listing/verify-rpc.sh` right before submitting; the genesis hash must still match.
- [ ] Optionally test in a real Backpack install (extension + mobile): custom RPC accepts the URL, balance appears after a faucet claim, a send confirms, the native coin label. Record screenshots.
- [ ] Optional: raise the public RPC limits or give Backpack a key. Backpack's backend may query a custom RPC on users' behalf.

## What to paste into the form

| Form theme | Source in this package |
|---|---|
| Project goals / description | NETWORK-LISTING.md sections 1 and 2 |
| Network details | NETWORK-LISTING.md section 3 and [network.json](network.json) |
| Unique aspects | sections 4 (Alpenglow), 5 (PQ key registry), 7 (ecosystem) |
| Documentation links | https://clawdchain.trade, https://clawdchain.trade/alpenglow, https://clawdchain.trade/sdk, https://api.clawdchain.trade, https://github.com/Solizardking/clawd-chain, [ONBOARDING.md](ONBOARDING.md) |
| Logos | `logos/clawd-chain-icon-1024.png`, `-512`, `-256`, `-128`, `-64`, `-32`, `clawd-chain-icon.svg`, `clawd-chain-mark.svg` |
| Token metadata | [token/clawd.token.json](token/clawd.token.json) |
| Risks | NETWORK-LISTING.md section 9 |
| Contact | owner supplies name and email |

Logo specifications: Backpack publishes none for network or token icons (its brand page covers Backpack's own marks). The icons here are square PNGs on an opaque dark background with the mascot inside the central ~70%, so circular and rounded-square crops do not cut it. The transparent mark is also included.

## Submitting
You submit the form yourself in a browser. Nothing was sent, posted or emailed while preparing this package.
