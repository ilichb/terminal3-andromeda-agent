const AceService = require('../services/ace');
const T3IdentityService = require('../services/t3-identity');

class AutonomousAgent {
  constructor(config) {
    this.ace = new AceService({
      apiKey: config.aceApiKey,
      evmPrivateKey: config.evmPrivateKey
    });
    this.t3 = new T3IdentityService({ privateKeyHex: config.t3PrivateKeyHex });
    this.agentWallet = config.agentWallet;
    this.results = [];
  }

  // Este método recibe una credencial ya emitida por Alice (o la emite si se da la clave privada de Alice)
  async run(task, alicePrivateKeyHex = null) {
    console.log('\n🤖 === ANDROMEDA TRUST AGENT (Delegation Flow) ===');
    console.log(`📋 Task: ${task}`);
    console.log('─'.repeat(50));

    let delegationValid = false;
    let vc = null;

    try {
      // 1. Obtener DID del agente
      const agentDidObj = await this.t3.getAgentDID();
      console.log(`[Step 0] Agent DID: ${agentDidObj.did.substring(0, 50)}...`);

      // 2. Si se proporciona la clave privada de Alice, emitir credencial de delegación (Alice -> Agent)
      if (alicePrivateKeyHex) {
        const limits = { permission: 'defi_security_audit', maxCostUSD: 0.1 };
        vc = await this.t3.issueDelegationVC(alicePrivateKeyHex, agentDidObj.did, limits);
        console.log('[Step 0] ✅ Delegation VC issued by Alice for Agent');

        // 3. El agente verifica la credencial (prueba criptográfica)
        const verification = await this.t3.verifyDelegationVC(vc);
        if (verification.valid) {
          console.log('[Step 0] ✅ Agent successfully verified Alice\'s delegation');
          delegationValid = true;
          this.results.push({ step: 'delegation', from: 'Alice', to: agentDidObj.did, limits: verification.limits });
        } else {
          console.error('[Step 0] ❌ Delegation verification failed');
        }
      } else {
        console.log('[Step 0] ℹ️ No Alice private key provided, skipping delegation demo');
        delegationValid = true; // Modo simple (solo identidad)
      }
    } catch (err) {
      console.warn('[Step 0] ⚠️ Delegation error:', err.message);
    }

    if (!delegationValid) {
      console.error('[Abort] Cannot proceed without valid delegation');
      return this.results;
    }

    // STEP 1: GPT-4o-mini analysis
    console.log('\n[Step 1] GPT-4o-mini analyzing task...');
    const analysis = await this.ace.chat(
      `You are an autonomous agent authorized by Alice. Analyze this task and give a concise action plan in 3 steps: "${task}"`
    );
    console.log(`✅ Analysis: ${analysis.substring(0, 100)}...`);
    this.results.push({ step: 'analysis', model: 'gpt-4o-mini', output: analysis });

    // STEP 2: Claude validation
    console.log('\n[Step 2] Claude validating plan...');
    const validation = await this.ace.analyzeWithClaude(
      `You are a security auditor. Validate this action plan for risks and provide feedback:\n${analysis}`
    );
    console.log(`✅ Validation: ${validation.substring(0, 100)}...`);
    this.results.push({ step: 'validation', model: 'claude-3-5-haiku', output: validation });

    // STEP 3: Kling video generation
    console.log('\n[Step 3] Kling generating visual report...');
    const videoPrompt = `Professional dashboard showing: ${task.substring(0, 80)}`;
    const videoResult = await this.ace.generateVideo(videoPrompt);
    console.log(`✅ Video: ${videoResult.video_url}`);
    this.results.push({ step: 'video', model: 'kling-v1', output: videoResult.video_url });

    console.log('\n📊 === WORKFLOW COMPLETE (Delegation Enabled) ===');
    console.log(`Solana agent wallet: ${this.agentWallet}`);
    this.results.forEach(r => console.log(`  ✓ ${r.step} → ${r.model || 'delegation'}`));
    return this.results;
  }
}

module.exports = AutonomousAgent;
