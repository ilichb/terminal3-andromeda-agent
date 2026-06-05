// Terminal 3 Identity Adapter — Real Delegation Flow (Alice → Agent)
// Uses @terminal3/bbs_vc for DID creation, BBS+ VC issuance, and verification.
//
// Key design decisions (informed by onboarding bugs #4–#7):
//   - createBbsCredential is called with w3cBbs=false because w3cBbs=true triggers a
//     JSON-LD expansion error ("@id value must be a string") in the SDK (Bug #4).
//   - verifyBbsVc is used (not verifyBbsVCW3c) because the W3C verifier rejects
//     proofs created without the W3C canonicalization pipeline (Bug #6).
//   - The verification result property is `isValid`, not `verified` (Bug #7/8).
//   - The `user` (subject) parameter must be an object { did: string }, not a bare
//     string, otherwise credentialSubject.id becomes undefined (Bug #4 root cause).

const { BbsDID, createBbsCredential, verifyBbsVc } = require('@terminal3/bbs_vc');

class T3IdentityService {
  constructor(config) {
    this.agentDid = null;
    this.agentPrivateKey = config.privateKeyHex;
  }

  /** Returns (and caches) the agent's own BbsDID object. */
  async getAgentDID() {
    if (!this.agentDid) {
      console.log('[T3] Creating Agent DID from private key...');
      this.agentDid = new BbsDID(this.agentPrivateKey);
      console.log('[T3] Agent DID:', this.agentDid.did);
    }
    return this.agentDid;
  }

  /**
   * Issues a BBS+ delegation credential where:
   *   - issuer  = Alice (the user who delegates, identified by issuerPrivateKeyHex)
   *   - subject = the Agent (identified by agentDidString)
   *
   * @param {string} issuerPrivateKeyHex  Alice's BLS12-381 private key (hex, 0x-prefixed)
   * @param {string} agentDidString       The agent's DID string (did:key:...)
   * @param {object} limits               Claims to embed: { permission, maxCostUSD, ... }
   */
  async issueDelegationVC(issuerPrivateKeyHex, agentDidString, limits) {
    const aliceDid = new BbsDID(issuerPrivateKeyHex);
    console.log(`[T3] Issuing VC — Issuer (Alice): ${aliceDid.did.substring(0, 45)}...`);
    console.log(`[T3]             — Subject (Agent): ${agentDidString.substring(0, 45)}...`);

    const credential = await createBbsCredential(
      aliceDid,                       // issuer: Alice's BbsDID (signs the credential)
      { did: agentDidString },        // subject: Agent DID as object — Bug #4 workaround
      limits,                         // claims embedded in credentialSubject
      ['DelegationCredential'],       // type array — single entry avoids Bug #5
      new Date(),                     // validFrom
      new Date(Date.now() + 86400000),// validUntil (+24 h)
      {},                             // options
      null,                           // proofFunction (auto)
      false                           // w3cBbs=false — Bug #4 workaround
    );

    console.log('[T3] Credential issued (BbsPlusSignature2020)');
    return credential;
  }

  /**
   * Verifies a BBS+ credential using verifyBbsVc.
   * Returns { valid: boolean, limits: object }.
   *
   * Note: verifyBbsVCW3c cannot be used here because credentials issued with
   * w3cBbs=false use a different proof structure ("BbsPlusSignature2020" instead
   * of "DataIntegrityProof / bbs-2023") — Bug #6.
   */
  async verifyDelegationVC(vc) {
    console.log('[T3] Verifying credential with BBS+...');
    try {
      const result = await verifyBbsVc(vc);
      // verifyBbsVc returns { isValid: boolean, message: string } — Bug #7/#8 note
      const isValid = result.isValid === true;
      console.log(`[T3] Verification result: ${isValid ? '✅ valid' : '❌ invalid'}`);
      if (!isValid) console.error('[T3] Details:', result.message);
      return { valid: isValid, limits: vc.credentialSubject };
    } catch (err) {
      console.error('[T3] Verification exception:', err.message);
      return { valid: false, error: err.message };
    }
  }
}

module.exports = T3IdentityService;
