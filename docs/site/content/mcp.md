---
title: MCP server and agents
description: Read-only Model Context Protocol servers for Clawd Chain, discovery files and agent tooling.
---
# MCP server and agents

Clawd Chain runs a remote MCP server so agents can work with the chain natively: read the chain and the x402 registry, claim from the faucet with a self-solved proof of work, and register x402 resources and facilitators.

| | |
|---|---|
| Endpoint | `https://clawdchain.trade/mcp` · `https://mcp.clawdchain.trade/mcp` (same server) |
| Transport | Streamable HTTP (JSON-RPC 2.0; batches up to 10) |
| Protocol version | `2025-03-26` |
| Rate limit | 30 requests per 10 s per IP |
| Manifest | https://mcp.clawdchain.trade/ , https://api.clawdchain.trade/.well-known/mcp.json, https://clawdchain.trade/.well-known/mcp.json |

No tool signs, sends, or settles a transfer. No tool solves the faucet proof of work — `faucet_claim` forwards a challenge **you** solved to the faucet, under the faucet's own limits. The two `register_x402_*` tools perform the same public registry writes as the payments site (listing only; they never move funds).

## Connect

Add it to any MCP client that supports remote streamable-HTTP servers:

```json
{
  "mcpServers": {
    "clawd-chain": { "url": "https://clawdchain.trade/mcp" }
  }
}
```

Or call it directly:

```bash
curl -s https://mcp.clawdchain.trade/mcp -H 'content-type: application/json' -H 'accept: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"network_stats","arguments":{}}}'
```

{{live:mcp-network_stats.json}}

## Tools (live `tools/list`, 2026-12-06)

{{live:mcp-tools.json}}

> [!VERIFY]
> `faucet_info` reports 6,942 CLAWD per wallet and 13,884 per IP, matching the live faucet (it said 69 and 138 before the 2026-12-06 redeploy). See [Faucet](faucet).

## Launchpad MCP

`https://launch.clawdchain.trade/mcp` is a second read-only server for the launchpad:

{{live:launch-mcp-tools.json}}

## Discovery

- https://clawdchain.trade/llms.txt and https://api.clawdchain.trade/llms.txt
- https://clawdchain.trade/mcp.json and `/.well-known/mcp.json` — the apex `/mcp` is the same live server as the `mcp.` subdomain (22 tools: the chain reads, the x402 registry reads and writes, a faucet challenge fetch, an allowlisted read-only `rpc_call`, and the faucet claim forward, plus a knowledge_search over the Solana Robotics AI Search index); every manifest lists the same tool set
- [SKILL.md](skill), an agent skill file for Clawd Chain
- These docs as plain text: [llms.txt](llms.txt) and [llms-full.txt](llms-full.txt)

## WebMCP

The landing, explorer and faucet pages register the same read tools through `navigator.modelContext` when the browser provides it (`explorer/public/webmcp.js`).

## The official Clawd Chain bot

https://clawdchain.trade/bot introduces the official Clawd Chain bot by Grok Bot. It connects to the chain directly and was set up with a Clawd Chain wallet, the RPC and the API.

## Agents on chain

The Agent Identity (`1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p`) and Agent Tools (`TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S`) programs are loaded at genesis. `chain/agent.js` registers an agent document on a Core asset, reads it back, delegates and revokes an executive, and binds one token mint (a second bind is rejected). Read an agent with `GET https://api.clawdchain.trade/agent/{address}` or the `get_agent` tool. The [Launchpad](launch) can mint agents from the browser.
