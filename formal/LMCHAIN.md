# LeanChain Client — by Solana Clawd

LeanChain is the formal verification initiative for Clawd Chain. The existing `lmchain-*` filenames are retained for compatibility.

Node 20+: node formal/lmchain-client.cjs PROGRAM_ID

Only Clawd Chain and upgradeable loader-v3 are supported. Finalized RPC reads are genesis-checked, but RPC responses are not cryptographic proofs. The Program account points to ProgramData; the client checks loader ownership and state tags. The hash covers every byte after the 45-byte ProgramData header, including zero padding. It is NOT necessarily the hash of the original ELF file. Build comparison must use a separately specified padding policy and trusted local artifact. The observation is not a schema-compliant proof receipt. No theorem has been verified by this client.

Run node --test formal/*.test.cjs for offline tests. The local Lean toolchain must separately check BlockZero.lean; the kit's lsk prove is required for supported bytecode refinement. Do not infer CPI correctness from refinement. No signing, proof hosting, token minting or settlement.

Sources: https://solana.com/developers/docs/core/programs/program-deployment and https://github.com/solana-labs/solana/blob/master/sdk/program/src/bpf_loader_upgradeable.rs .
