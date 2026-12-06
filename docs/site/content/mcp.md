---
title: MCP server and agents
description: Read-only Model Context Protocol servers for Clawd Chain, discovery files and agent tooling.
---
# MCP server and agents

Clawd Chain runs a **read-only** remote MCP server so agents can read the chain natively.

| | |
|---|---|
| Endpoint | `https://mcp.clawdchain.trade/mcp` |
| Transport | Streamable HTTP (JSON-RPC 2.0; batches up to 10) |
| Protocol version | `2025-03-26` |
| Rate limit | 30 requests per 10 s per IP |
| Manifest | https://mcp.clawdchain.trade/ , https://api.clawdchain.trade/.well-known/mcp.json, https://clawdchain.trade/.well-known/mcp.json |

No tool signs, sends, settles, or requests an airdrop. No tool solves the faucet proof of work.

## Connect

Add it to any MCP client that supports remote streamable-HTTP servers:

```json
{
  "mcpServers": {
    "clawd-chain": { "url": "https://mcp.clawdchain.trade/mcp" }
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
- https://clawdchain.trade/mcp.json and `/.well-known/mcp.json` (note: the apex manifest lists 13 tools; the API manifest lists 15, adding the two x402 registry tools)
- [SKILL.md](skill), an agent skill file for Clawd Chain
- These docs as plain text: [llms.txt](llms.txt) and [llms-full.txt](llms-full.txt)

## WebMCP

The landing, explorer and faucet pages register the same read tools through `navigator.modelContext` when the browser provides it (`explorer/public/webmcp.js`).

## The official Clawd Chain bot

https://clawdchain.trade/bot introduces the official Clawd Chain bot by Grok Bot. It connects to the chain directly and was set up with a Clawd Chain wallet, the RPC and the API.

## Agents on chain

The Agent Identity (`1DREGFgysWYxLnRnKQnwrxnJQeSMk2HmGaC6whw2B2p`) and Agent Tools (`TLREGni9ZEyGC3vnPZtqUh95xQ8oPqJSvNjvB7FGK8S`) programs are loaded at genesis. `chain/agent.js` registers an agent document on a Core asset, reads it back, delegates and revokes an executive, and binds one token mint (a second bind is rejected). Read an agent with `GET https://api.clawdchain.trade/agent/{address}` or the `get_agent` tool. The [Launchpad](launch) can mint agents from the browser.
