import { BbsDID, createBbsCredential } from '@terminal3/bbs_vc';

const privateKeyHex = '0x325d6c1c14762c454e90d4a0d9fba47e5f4aee9e2d0524903a5e71a424cdb7e0';
const issuer = new BbsDID(privateKeyHex);
const userDid = 'did:example:agent123';

// credentials debe ser un objeto, no un array
const claims = {
  permission: 'can_audit_defi',
  maxCost: 0.1
};

// type debe ser un array de strings
const types = ['VerifiableCredential', 'DelegationCredential'];

const validFrom = new Date();
const validUntil = new Date(Date.now() + 86400000); // 24 hours

try {
  const credential = await createBbsCredential(
    issuer,          // issuer: DIDWithKey
    userDid,         // user: DID (string)
    claims,          // credentials: Record<string, unknown>
    types,           // type: string[] (array)
    validFrom,       // validFrom: Date
    validUntil,      // validUntil: Date
    {},              // options: VerificationOptions
    null,            // proofFunction (auto)
    true             // w3cBbs: boolean
  );

  console.log('✅ Credential issued successfully');
  console.log('Credential:', JSON.stringify(credential, null, 2));
} catch (err) {
  console.error('❌ Error:', err.message);
  if (err.stack) console.error('Stack:', err.stack);
}
