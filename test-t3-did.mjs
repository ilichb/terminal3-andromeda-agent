import { BbsDID } from '@terminal3/bbs_vc';

const privateKeyHex = '0x325d6c1c14762c454e90d4a0d9fba47e5f4aee9e2d0524903a5e71a424cdb7e0';

try {
  const did = new BbsDID(privateKeyHex);
  console.log('✅ DID created:', did.did);
  console.log('DID method:', did.method);
  console.log('DID method specific id:', did.methodSpecificId);
} catch (err) {
  console.error('❌ Error:', err.message);
  console.error('Stack:', err.stack);
}
