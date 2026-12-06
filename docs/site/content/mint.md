---
title: Public mint
description: Mint Metaplex Core NFTs on Clawd Chain without the creator key.
---
# Public mint

https://mint.clawdchain.trade (also https://clawdchain.trade/mint) is a public Metaplex Core mint. The creator opens a collection; any other wallet can then mint until the supply cap is met or the sale is closed. The asset keeps the collection name and the minter becomes the owner.

- Rules: `chain/public-mint.js` ("Any wallet can mint until the sale is closed or the cap is met").
- Program: Metaplex Core `CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d`.
- Running the page locally: from the repo root run `python3 -m http.server 8787` and open `http://127.0.0.1:8787/mint/` (a `file:` URL cannot load the rules in every browser).

Core Candy Machine (`CMACYFENjoBMHzapRXyo1JZkVS6EtaDDzkjMrmQLvr4J`) and Candy Guard (`CMAGAKJ67e9hRZgfC5SFTbZH8MgEmtqazKXjmkaJjWTJ`) are also on chain for larger drops. For NFT code see `chain/nft.js` in the [SDK](sdk) page.
