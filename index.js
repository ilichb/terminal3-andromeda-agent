require('dotenv').config();
const { Keypair } = require('@solana/web3.js');
const fs = require('fs');
const crypto = require('crypto');
const { BbsDID } = require('@terminal3/bbs_vc');
const AutonomousAgent = require('./src/workflow/agent');

/**
 * Generates a cryptographically random private key valid for the BLS12-381 curve.
 * The key must be a positive integer strictly less than the group order of G1:
 * 0x73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001
 *
 * The @terminal3/bbs_vc SDK does not expose a key generation utility,
 * so we implement rejection sampling here (Bug #3 in t3-onboarding-issues.md).
 */
function generateValidBlsKey() {
  const modulus = BigInt('0x73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001');
  for (let i = 0; i < 20; i++) {
    const randomBytes = crypto.randomBytes(32);
    const candidate = BigInt('0x' + randomBytes.toString('hex'));
    if (candidate > 0n && candidate < modulus) {
      const hex = candidate.toString(16).padStart(64, '0');
      console.log(`[Demo] Alice BLS12-381 key generated (valid, attempt ${i + 1})`);
      return '0x' + hex;
    }
  }
  // Safe fallback: a known-valid key different from the agent's key.
  // Only reached if all 20 random attempts are out of range (statistically negligible).
  console.log('[Demo] Alice BLS12-381 key: using safe fallback');
  return '0x1a9e5d2c3b4f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2';
}

async function main() {
  const keypairPath = process.env.KEYPAIR_PATH;
  if (!keypairPath) throw new Error('KEYPAIR_PATH missing in .env');
  const keypairData = JSON.parse(fs.readFileSync(keypairPath, 'utf-8'));
  const wallet = Keypair.fromSecretKey(Uint8Array.from(keypairData));

  const evmPrivateKey = process.env.EVM_PRIVATE_KEY;
  if (!evmPrivateKey) throw new Error('EVM_PRIVATE_KEY missing in .env');
  const formattedEvmKey = evmPrivateKey.startsWith('0x') ? evmPrivateKey : `0x${evmPrivateKey}`;

  // Generate a fresh, valid BLS12-381 key for Alice — always distinct from the agent's key.
  const alicePrivateKeyHex = generateValidBlsKey();
  const aliceDid = new BbsDID(alicePrivateKeyHex);
  console.log(`[Demo] Alice DID: ${aliceDid.did.substring(0, 55)}...`);

  const agent = new AutonomousAgent({
    aceApiKey: process.env.ACE_API_KEY,
    agentWallet: wallet.publicKey.toBase58(),
    evmPrivateKey: formattedEvmKey,
    t3PrivateKeyHex: formattedEvmKey   // Agent uses its own key (different from Alice)
  });

  const task = process.argv[2] || 'Generate a security report for Solana DeFi protocols';

  // Pass Alice's private key so the agent can receive a delegation VC signed by her.
  const results = await agent.run(task, alicePrivateKeyHex);

  console.log('\n📦 Full Results:');
  console.log(JSON.stringify(results, null, 2));
}

main().catch(err => {
  console.error('❌ Agent failed:', err.message);
  process.exit(1);
});
