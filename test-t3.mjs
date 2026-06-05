import pkg from '@terminal3/bbs_vc';
const { createDID, issueCredential, verifyCredential } = pkg;

async function main() {
  console.log('🔐 Terminal 3 SDK Test');
  
  try {
    // 1. Create a DID
    const did = await createDID('key');
    console.log('✅ DID created:', did);
    
    // 2. Issue a simple credential
    const credential = await issueCredential({
      did: did,
      credential: {
        '@context': ['https://www.w3.org/2018/credentials/v1'],
        type: ['VerifiableCredential', 'TestCredential'],
        issuer: did,
        issuanceDate: new Date().toISOString(),
        credentialSubject: {
          id: 'did:example:agent123',
          permission: 'can_audit_defi',
          maxCost: 0.1
        }
      }
    });
    console.log('✅ Credential issued:', JSON.stringify(credential, null, 2));
    
    // 3. Verify the credential
    const verification = await verifyCredential(credential);
    console.log('✅ Verification result:', verification);
    
  } catch (err) {
    console.error('❌ Error:', err.message);
    console.error('Stack:', err.stack);
  }
}

main();
