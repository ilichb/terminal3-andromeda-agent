// Simple smoke test for Terminal 3 SDK
async function testT3SDK() {
  console.log('[T3 Smoke] Attempting to load SDK...');
  try {
    const sdk = await import('@terminal3/sdk');
    console.log('[T3 Smoke] SDK loaded successfully');
    
    // Attempt to create a DID
    const did = await sdk.createDID('key');
    console.log('[T3 Smoke] DID created:', did);
    return true;
  } catch (err) {
    console.error('[T3 Smoke] ERROR:', err.message);
    
    // Save the error to bug log
    const fs = require('fs');
    const logHeader = `## ${new Date().toISOString()}\n- Smoke test failed: ${err.message}\n\n`;
    fs.appendFileSync('t3-onboarding-issues.md', logHeader);
    return false;
  }
}

testT3SDK();
