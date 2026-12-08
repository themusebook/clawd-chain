# Non-destructive outage triage

Run node deploy/hetzner/check-network.cjs from an independent machine (Node 20+). Nonzero exit indicates an unavailable, wrong-genesis or stalled public RPC, not necessarily a failed validator. No write methods are used.

On the authorized host, inspect uptime, disk space and inodes, Docker status, and docker volume inspect clawd-ledger. Inspect the actual running validator's mounts and deployment overlays before changing anything. The named ledger volume must be preserved. Existing compose services already use unless-stopped restart policies.

Do not run compose down -v, prune volumes, change LEDGER_RESET_TOKEN, regenerate genesis, or launch a replacement validator. Inspect logs locally and redact secrets before sharing. If Docker or services are stopped, restore only after confirming the existing volume, deployment configuration and backup status. Use the exact existing compose overlays; do not blindly rebuild.

Expected genesis from SDK: BjbvUdJLreJzCfVEQZHi3D4QttNyp3P5mNXEvHw56kBP. Older operations documentation also lists a previous genesis; reconcile against trusted deployment records before any recovery. Verify slot progression and program availability after recovery.

The checked-in Hetzner compose specifies AIRDROP_SOL=6942; this is configuration, not proof of the live faucet payout.

This monitor is manual; deploy independently and configure alerts separately. No automatic restart or recovery is enabled.
