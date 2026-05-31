// Smoke test for Terminal 3 SDK integration
// Run with: node src/services/smoke-test.js

async function testT3SDK() {
  console.log('[T3 Smoke] Starting Terminal 3 SDK validation...');
  let hasError = false;
  const logFile = 't3-onboarding-issues.md';
  const fs = require('fs');

  try {
    console.log('[T3 Smoke] Attempting to load @terminal3/sdk...');
    const t3 = await import('@terminal3/sdk');
    console.log('[T3 Smoke] ✅ SDK loaded successfully');

    console.log('[T3 Smoke] Creating DID...');
    const did = await t3.createDID('key');
    console.log('[T3 Smoke] ✅ DID created:', did);
  } catch (err) {
    console.error('[T3 Smoke] ❌ ERROR:', err.message);
    hasError = true;
    const errorMsg = `## ${new Date().toISOString()}\n- **Smoke test failed**: ${err.message}\n- Stack: ${err.stack || 'N/A'}\n\n`;
    fs.appendFileSync(logFile, errorMsg);
  }

  if (hasError) {
    console.log(`[T3 Smoke] Errors logged to ${logFile}`);
    process.exit(1);
  } else {
    console.log('[T3 Smoke] All tests passed');
    process.exit(0);
  }
}

testT3SDK();
