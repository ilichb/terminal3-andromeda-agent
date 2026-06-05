import { BbsDID, createBbsCredential } from '@terminal3/bbs_vc';

const privateKeyHex = '0x325d6c1c14762c454e90d4a0d9fba47e5f4aee9e2d0524903a5e71a424cdb7e0';
const issuer = new BbsDID(privateKeyHex);
const userDid = 'did:example:agent123';

const claims = {
  permission: 'can_audit_defi',
  maxCost: 0.1
};

const types = ['DelegationCredential']; // sin 'VerifiableCredential'?

const validFrom = new Date();
const validUntil = new Date(Date.now() + 86400000);

try {
  // w3cBbs = false
  const credential = await createBbsCredential(
    issuer,
    userDid,
    claims,
    types,
    validFrom,
    validUntil,
    {},
    null,
    false   // 🔑 w3cBbs = false
  );
  console.log('✅ Credential issued (non-W3C)');
  console.log(JSON.stringify(credential, null, 2));
} catch (err) {
  console.error('Error:', err.message);
}
