---
title: Airdrop preview
description: The planned Clawd Chain airdrop points preview. Nothing has been sent.
---
# Airdrop preview

https://clawdchain.trade/airdrop previews a **planned** airdrop for wallets that launch tokens or trade on the Clawd launchpad. Points update live from the chain.

> [!WARNING]
> Preview only. **Nothing has been sent**, the pool size is **not set (TBD)**, and the rules may change before the final snapshot. The API reports `"mode": "planning-only"`.

## Rules (live `/api/airdrop`, 2026-12-06)

- **Launch:** 100 points per token launched from your own wallet, up to 5 launches.
- **Trade:** 10 points per CLAWD of volume, up to 1,000 points. At least 0.05 CLAWD of volume and 2 trades.
- **Fair play:** quick buy→sell round trips on the same token within 60 s count at 25%. House, team and test wallets are excluded. Only trades signed by your own wallet count.
- The API also lists referral parameters (`pointsPerReferralClawd` 1,000, `maxReferralPoints` 500) that the page does not describe: to verify.

{{live:airdrop.json}}

## Timeline (from the page)

1. Now: points preview.
2. Wallet-signed trading ships, so trades can be credited.
3. Final snapshot date announced, then the snapshot is taken.
4. Allocation published with a 7-day review window.
5. Claim opens.

API: `GET https://clawdchain.trade/api/airdrop` and `GET https://clawdchain.trade/api/airdrop/<wallet>`.
