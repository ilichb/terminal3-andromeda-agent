import { BbsDID, createBbsCredential } from '@terminal3/bbs_vc';

const privateKeyHex = '0x325d6c1c14762c454e90d4a0d9fba47e5f4aee9e2d0524903a5e71a424cdb7e0';
const issuer = new BbsDID(privateKeyHex);

// user debe ser un objeto con @id
const user = { id: 'did:example:agent123' };

const claims = {
  permission: 'can_audit_defi',
  maxCost: 0.1
};

const types = ['VerifiableCredential', 'DelegationCredential'];

const validFrom = new Date();
const validUntil = new Date(Date.now() + 86400000);

try {
  const credential = await createBbsCredential(
    issuer,
    user,            // usuario como objeto con id
    claims,
    types,
    validFrom,
    validUntil,
    {},
    null,
    true
  );
  console.log('✅ Credential issued');
  console.log(JSON.stringify(credential, null, 2));
} catch (err) {
  console.error('Error:', err.message);
}
