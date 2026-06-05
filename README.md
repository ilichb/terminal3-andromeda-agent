# 🤖 Andromeda Trust Agent

*Verifiable Autonomous Agent · Real Delegation · x402 Payments*

[![Terminal3](https://img.shields.io/badge/Terminal3-Agent%20Auth%20SDK-4A148C?style=for-the-badge)](https://terminal3.io)
[![Solana](https://img.shields.io/badge/Solana-SAP%20Registered-14F195?style=for-the-badge&logo=solana&logoColor=white)](https://explorer.solana.com/address/GUjhtFcxBEpi1TEzzXvXNgkvgggrfgGvobLBxXcLBBWr)
[![Base](https://img.shields.io/badge/Base-x402%20Payments-0052FF?style=for-the-badge&logo=coinbase&logoColor=white)](https://basescan.org/address/0x12458CD567C9f01cbA220Fe3f2Af97034f9635bb)
[![AceDataCloud](https://img.shields.io/badge/AceDataCloud-3%20Services-FF6B00?style=for-the-badge)](https://platform.acedata.cloud)

**🏆 Terminal 3 Hackathon Submission — June 2026**  
**Categories:** $300 Best Agent Implementation + $200 Bug Discovery

---

## 🚀 Overview

Andromeda Trust Agent is an autonomous AI agent designed to execute workflows and process micro-payments securely on behalf of users. It integrates **Terminal 3's BBS+ Verifiable Credentials** to enforce cryptographically signed execution limits and permissions, and uses the **x402 protocol** to perform autonomous USDC settlements on **Base mainnet**.

### Key Features
*   **Decentralized Identity (DID)**: Proves agent identity with a `BbsDID` generated from its EVM private key.
*   **Real Delegation (Alice → Agent)**: A user (Alice) generates a unique BLS12-381 key, creates a DID, and signs a Verifiable Credential (VC) granting the agent scoped permissions (`defi_security_audit`) and a maximum budget (`maxCostUSD: 0.1`).
*   **Cryptographic Verification**: The agent verifies the signature and subject of the delegation credential using BBS+ signatures before proceeding.
*   **Autonomous x402 Payments**: Leverages `x402-fetch` to dynamically settle payments in USDC on Base mainnet when encountering `HTTP 402 Payment Required` errors.
*   **Multi-Model AI Pipeline**:
    *   **GPT-4o-mini**: Formulates the initial analysis and action plan.
    *   **Claude 3.5 Haiku**: Audits the plan for risks and acts as a security guardrails layer.
    *   **Kling v1**: Synthesizes the final output into a generated video report.

---

## 🔐 Terminal 3 Integration & Delegation

| Feature | Implementation Detail |
| :--- | :--- |
| **Agent Identity** | Generated via `BbsDID` from the agent's private key. |
| **User Identity (Alice)** | Independent `BbsDID` generated from a fresh, valid BLS12-381 private key. |
| **VC Issuance** | `createBbsCredential(issuer=Alice, subject=Agent, limits, w3cBbs=false)`. |
| **Verification** | `verifyBbsVc(vc)` → `result.isValid === true`. |
| **Scoped Limits** | Enforces `{ permission: 'defi_security_audit', maxCostUSD: 0.1 }` claims. |

### Real-time Console Logs:
```text
[Demo] Alice BLS12-381 key generated (valid, attempt 4)
[Demo] Alice DID: did:key:zUC73gfJn5atpvc6dGzMEfYZHJrGW77AEb2e1THJic4oP3A...

🤖 === ANDROMEDA TRUST AGENT (Delegation Flow) ===
📋 Task: Generate a security report for Solana DeFi protocols
──────────────────────────────────────────────────
[T3] Creating Agent DID from private key...
[T3] Agent DID: did:key:zUC795vjZGh7EZxq9SRFzed8zCw51KSmnkyaF58KNY1Vfkqvh2azWS4R3S6MHFjhgMVSvMTYf7wrRVZV5w3AeJnSJAPnAd5DrVJ3uQTqV5dWa6r4XNN8wUogvvtPbFLsnLfg2WG
[Step 0] Agent DID: did:key:zUC795vjZGh7EZxq9SRFzed8zCw51KSmnkyaF58KNY...
[T3] Issuing VC — Issuer (Alice): did:key:zUC73gfJn5atpvc6dGzMEfYZHJrGW77AEb2e1...
[T3]             — Subject (Agent): did:key:zUC795vjZGh7EZxq9SRFzed8zCw51KSmnkyaF...
[T3] Credential issued (BbsPlusSignature2020)
[Step 0] ✅ Delegation VC issued by Alice for Agent
[T3] Verifying credential with BBS+...
[T3] Verification result: ✅ valid
[Step 0] ✅ Agent successfully verified Alice's delegation
```

---

## 💸 On-Chain Payments (x402)

The agent integrates a resilient network client wrapped with `x402-fetch` to handle paid API access.
*   Upon receiving an `HTTP 402 Payment Required` status, the agent automatically signs and submits a USDC transfer on **Base mainnet** to pay for the resource.
*   **Verification**: Active on-chain transaction logs can be checked on [Basescan](https://basescan.org/address/0x12458CD567C9f01cbA220Fe3f2Af97034f9635bb#tokentxns).

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    Alice[👤 User Alice DID] -- 1. Signs Delegation VC --> VC[Credential limits: 0.1 USDC]
    VC --> Agent[🤖 Autonomous Agent]
    Agent -- 2. Validates VC using verifyBbsVc --> CryptoCheck{Is VC Valid?}
    CryptoCheck -- Yes ✅ --> GPT[GPT-4o-mini: Plan Analysis]
    CryptoCheck -- No ❌ --> Abort[Abort Execution]
    
    GPT --> Claude[Claude 3.5: Validation Guardrails]
    Claude --> Kling[Kling v1: Report Video]
    Kling --> PaymentClient[x402-fetch client]
    PaymentClient -- 3. Settles USDC on Base mainnet if HTTP 402 --> Base[Base Blockchain]
```

---

## 🐞 Bug Hunting & Documentation Reports ($200 Category)

We performed a deep-dive onboarding audit of `@terminal3/bbs_vc` and documented **8 key bugs and gaps**, including:
1.  **Missing `generateBlsKey()` Utility**: No function exists to generate a valid BLS12-381 key, causing `crypto.randomBytes` to fail ~50% of the time. We implemented rejection sampling to solve this.
2.  **`w3cBbs=true` JSON-LD Failure**: Serialization crashes with `@id value must be a string` due to missing validations.
3.  **Verifier Return Property Mismatch**: `verifyBbsVc` returns `{ isValid }` while `verifyBbsVCW3c` returns `{ verified }`.

For the full detailed list of issues, workarounds, and suggested fixes, see [t3-onboarding-issues.md](t3-onboarding-issues.md).

---

## 📦 Getting Started

### Prerequisites
*   Node.js 20+
*   Solana Keypair (to identify your Solana Agent wallet)
*   EVM Private Key (with USDC on Base mainnet for x402 payments)
*   Ace Data Cloud API Key

### Installation

```bash
git clone https://github.com/ilichb/terminal3-andromeda-agent
cd terminal3-andromeda-agent
npm install
```

### Configuration

Create a `.env` file in the root directory:
```bash
cp .env.example .env
```
Fill in the configuration variables:
```ini
ACE_API_KEY=your_acedata_key
EVM_PRIVATE_KEY=your_evm_private_key_hex
KEYPAIR_PATH=/path/to/solana-keypair.json
```

### Running the Agent

Run the orchestrator with any task description:
```bash
node index.js "Generate a security report for Solana DeFi protocols"
```

---

## 📂 Repository Structure

```text
.
├── src/
│   ├── services/
│   │   ├── ace.js              # Ace Data Cloud multi-model API client
│   │   ├── x402-payment.js     # Viem-based x402-fetch client wrapper
│   │   └── t3-identity.js      # Terminal 3 DID & VC management
│   └── workflow/
│       └── agent.js            # Agent orchestration flow
├── index.js                    # Entry point (generates valid BLS keys)
├── t3-onboarding-issues.md     # Onboarding & SDK bug report (8 issues)
├── .env.example                # Template configuration
└── README.md                   # Project documentation
```

---

## 📜 License

MIT © Ilich Blanco

*Built for Terminal 3, Ace Data Cloud, and OOBE Protocol. Trust is not given – it's verified.*
