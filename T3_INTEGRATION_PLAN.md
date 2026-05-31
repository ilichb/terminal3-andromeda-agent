# Terminal 3 Integration Plan – Andromeda Trust Agent

## Objective
Add verifiable identity (DID/VC), user-delegated authorization, and TEE-ready execution to the autonomous agent.

## Key Features
- Agent DID and Verifiable Credentials
- User-delegated scoped permissions (Alice → Agent)
- Verifiable Presentation before each AI tool call
- TEE simulation (or real enclave if provided)
- Signed compliance receipt after execution

## Timeline (June 4-7, 2026)
- **June 4 AM**: Run `npm run t3:integrate` to catch SDK bugs.
- **June 4 PM**: Replace mocks with real Terminal 3 SDK calls.
- **June 5-6**: Implement user delegation flow (Alice issues VC to agent).
- **June 7**: Final demo and submission.

## Success Metrics
- Agent can prove its identity on-chain.
- Agent respects user-set limits (e.g., max 0.1 USDC per audit).
- Execution generates a verifiable receipt.
