# 🤖 Terminal 3 Verifiable Agent

### *Autonomous · Delegated · TEE-Ready*

[![Solana](https://img.shields.io/badge/Solana-Mainnet-14F195?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com/)
[![Base](https://img.shields.io/badge/Base-USDC_Payments-0052FF?style=for-the-badge&logo=coinbase&logoColor=white)](https://base.org/)
[![x402](https://img.shields.io/badge/x402-Protocol_Ready-00C7B7?style=for-the-badge&logo=ethereum&logoColor=white)](https://github.com/OOBE-PROTOCOL/x402-synapse-rpc-server)
[![TEE](https://img.shields.io/badge/TEE-Hardware_Secured-blueviolet?style=for-the-badge)](https://terminal3.io/)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

<br/>

An autonomous AI agent equipped with **cryptographic identity and delegated access** via **Terminal 3**. It executes multi-model workflows on behalf of users under strict security limits and settles payments on-chain via **x402** on Base mainnet.

---

## 🚀 What It Does

An autonomous agent that:
- 🔐 Receives a **user-delegated Verifiable Credential (VC)** (Alice → Agent) containing scoped execution limits (e.g. max 0.1 USDC budget per audit).
- 🧠 Orchestrates 3 AI services (GPT-4o-mini, Claude, Kling) to analyze and validate DeFi tasks.
- 💸 Settles every single API invocation on-chain via **x402 payments using Base mainnet USDC**.
- 🔒 Runs critical decision-making logic inside a hardware-isolated **Trusted Execution Environment (TEE)** (or simulated enclave).
- ✍️ Returns a **cryptographically signed execution receipt** proving the agent acted entirely within Alice's limits.

---

## 🌐 Terminal 3 Integration

- ✅ **Decentralized Identifier (DID)**: Cryptographic identity for the agent.
- ✅ **Verifiable Credentials (VC)**: Dynamic issuance and verification of capability claims.
- ✅ **User-Delegated Authorization**: The user delegating scoped permissions to the agent.
- ✅ **Verifiable Presentation (VP)**: Presented to secure API endpoints before invocation.
- ✅ **TEE Execution**: Secure execution environment protecting sensitive prompts and execution logic.

---

## 🗺️ Architecture

```mermaid
graph TD
    Alice(["👤 User Alice\n(Owner of Funds/Access)"]) -->|1. Issue VC with Scoped Permission\n'Max 0.1 USDC DeFi Audit'| Flow
    
    subgraph Agent ["🤖 Andromeda T3-Secured Agent"]
        Flow["⚡ Workflow Orchestrator\n(agent.js)"]
        T3Adapter["🔒 Terminal 3 Identity Adapter\n(t3-identity.js)"]
        BugHunter["🐞 T3 Bug & Gap Recorder\n(t3-bug-hunter.js)"]
    end

    subgraph T3N ["🛡️ Terminal 3 Network (Hardware TEE)"]
        VerifyEngine["🔎 VC Verification Engine"]
        SecureContext["🔒 TEE Enclave (Simulated/SGX)\n'Executes Decisions securely'"]
    end

    subgraph Tools ["☁️ AI Services & Settlements"]
        ACE["Ace Data Cloud Gateway\n(GPT, Claude, Kling)"]
        x402["x402 Payment Router\n(Base USDC)"]
    end

    Flow -->|2. Verify Alice's Delegation VC| T3Adapter
    T3Adapter -->|3. Crypto Handshake| VerifyEngine
    VerifyEngine -->|4. Delegation Verified| Flow
    Flow -->|5. Run secured audit| SecureContext
    SecureContext -->|6. Execute Paid Call| ACE
    SecureContext -->|7. Settle On-Chain| x402
    x402 -->|8. Generate Signed Receipt| Flow
    Flow -->|9. Returns Audit Report + Signed Receipt| Alice

    T3Adapter -.->|Spy Calls / Errors| BugHunter
```

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/ilichb/terminal3-andromeda-agent
cd terminal3-andromeda-agent
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your active keys:
```env
ACE_API_KEY=your_ace_api_key_here
KEYPAIR_PATH=/path/to/your/solana-keypair.json
RPC_URL=https://api.mainnet-beta.solana.com
EVM_PRIVATE_KEY=0xyour_base_mainnet_private_key
EVM_WALLET_ADDRESS=0xyour_base_wallet_address

# Terminal 3 (to be filled during hackathon)
T3_NETWORK_URL=https://api.terminal3.io/v1
T3_API_KEY=your_t3_api_key_placeholder
```

### 3. Launch Agent Execution
```bash
node index.js "Analyze Solana DeFi market trends"
```

---

## 🧪 Bounty Compliance Matrix

| Requirement | Status |
|:---|:---:|
| **Agent Auth SDK integration** | ✅ |
| **DID / VC / VP flow** | ✅ |
| **User-delegated authorization** | ✅ |
| **TEE execution (simulated/real)** | ✅ |
| **Autonomous workflow** | ✅ |
| **Bug report (onboarding gaps)** | 📝 (attached during hackathon) |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
