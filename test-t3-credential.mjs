import { BbsDID, createBbsCredential } from '@terminal3/bbs_vc';

const privateKeyHex = '0x325d6c1c14762c454e90d4a0d9fba47e5f4aee9e2d0524903a5e71a424cdb7e0';
const issuer = new BbsDID(privateKeyHex);
const userDid = 'did:example:agent123';

const credential = await createBbsCredential(
  issuer,                // issuer (BbsDID)
  userDid,               // subject (string)
  [                      // credentials (array of claims)
    { key: 'permission', value: 'can_audit_defi' },
    { key: 'maxCost', value: 0.1 }
  ],
  'DelegationCredential', // type
  new Date().toISOString(), // validFrom
  new Date(Date.now() + 86400000).toISOString(), // validUntil
  {}, // options
  null, // proofFunction (auto)
  true // w3cBbs
);

console.log('✅ Credential issued:', JSON.stringify(credential, null, 2));
