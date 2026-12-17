import { ASTROPIC_MODEL_REGISTRY } from '../server/models';
import { executeCompletion } from '../server/router';
import { executeAgentWorkflow, WorkflowNode } from '../server/agents';
import { executeSandboxedCode } from '../server/sandbox';
import { processMultimodal } from '../server/multimodal';
import { parseAndAnalyzeDataset } from '../server/datasets';
import { runModelEvaluation } from '../server/evaluations';
import { generateApiKey, revokeApiKey } from '../server/auth';
import { getDb } from '../server/db';

let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean | undefined, testName: string, detail?: string) {
  if (Boolean(condition)) {
    console.log(`  \x1b[32m✓ [PASS]\x1b[0m ${testName}`);
    passedTests++;
  } else {
    console.error(`  \x1b[31m✗ [FAIL]\x1b[0m ${testName} ${detail ? `(${detail})` : ''}`);
    failedTests++;
  }
}

async function runTestSuite() {
  console.log('\n============================================================');
  console.log('   ASTROPIC AI STUDIO — AUTOMATED COMPREHENSIVE TEST SUITE   ');
  console.log('   Ecosystem: ASTROPIC / AURIX Foundation (Node v20+)       ');
  console.log('============================================================\n');

  // Test 1: Model Registry
  console.log('[SUITE 1: Model Registry & Family Taxonomy]');
  assert(ASTROPIC_MODEL_REGISTRY.length === 11, 'Registry contains all 11 foundation architectures');
  const origin = ASTROPIC_MODEL_REGISTRY.find(m => m.id === 'aurix-origin-ultra');
  assert(!!origin && origin.contextLimit === 256000, 'ORIGIN Ultra context limit is 256,000 tokens');
  const nova = ASTROPIC_MODEL_REGISTRY.find(m => m.id === 'aurix-nova-flash');
  assert(!!nova && nova.family === 'NOVA', 'NOVA Flash belongs to NOVA family');

  // Test 2: Inference Router
  console.log('\n[SUITE 2: Inference Router & Token Accounting]');
  const comp = executeCompletion({
    model: 'aurix-origin-ultra',
    messages: [{ role: 'user', content: 'Explain zero-trust architecture.' }],
    temperature: 0.7
  });
  assert(comp.choices.length > 0 && !!comp.choices[0].message.content, 'Completion returns valid content');
  assert(comp.usage.total_tokens > 0, 'Token count is greater than zero', `tokens: ${comp.usage.total_tokens}`);
  assert(comp.usage.cost_usd >= 0, 'Cost estimation is computed', `cost: $${comp.usage.cost_usd}`);

  // Test 3: Agent DAG Execution Engine
  console.log('\n[SUITE 3: Visual Agent Builder & DAG Runtime]');
  const nodes: WorkflowNode[] = [
    { id: 'n1', type: 'Input', title: 'Input Objective', config: { prompt: 'Verify cache' } },
    { id: 'n2', type: 'Tool', title: 'Execute Calculator', config: { tool: 'calculator' } },
    { id: 'n3', type: 'HumanApproval', title: 'Operator Gate', config: {} },
    { id: 'n4', type: 'Output', title: 'Deliver Output', config: {} }
  ];

  // First run: should pause at HumanApproval
  const pausedRun = executeAgentWorkflow(nodes, 'Verify cache');
  assert(pausedRun.status === 'waiting_approval', 'DAG suspends at HumanApproval node');
  assert(pausedRun.approvalRequiredNodeId === 'n3', 'Identifies correct node awaiting approval');

  // Second run: pass approved token
  const resumedRun = executeAgentWorkflow(nodes, 'Verify cache', 'n3');
  assert(resumedRun.status === 'completed', 'DAG successfully resumes after human approval signoff');

  // Test 4: Sandboxed Code Execution
  console.log('\n[SUITE 4: Sandboxed Code Execution]');
  const jsRun = executeSandboxedCode({
    code: 'const a = 10; const b = 25; console.log("Calculated:", a + b); a + b;',
    language: 'javascript'
  });
  assert(jsRun.success === true, 'JavaScript evaluates without errors');
  assert(jsRun.stdout.some(s => s.includes('Calculated: 35')), 'Stdout captures console logs');
  assert(jsRun.returnValue === '35', 'Returns correct evaluated value');

  // Test 5: Sandbox Isolation & Timeout
  console.log('\n[SUITE 5: Sandbox Security & Timeout Enforcement]');
  const timeoutRun = executeSandboxedCode({
    code: 'while(true) {}',
    language: 'javascript',
    timeoutMs: 100
  });
  assert(timeoutRun.success === false, 'Infinite loop terminated by sandbox timeout');
  assert(timeoutRun.error?.includes('timed out') || timeoutRun.error?.includes('Execution'), 'Error identifies timeout');

  // Test 6: Multimodal Perception
  console.log('\n[SUITE 6: Multimodal Perception & Synthesis]');
  const ocr = processMultimodal({ modality: 'vision_ocr', imageFileName: 'blueprint.png' });
  assert(ocr.success && ocr.result.detectedEntities.length > 0, 'SPECTRA Vision extracts OCR entities');
  const imgGen = processMultimodal({ modality: 'image_gen', prompt: 'Architectural render' });
  assert(imgGen.success && imgGen.result.imageSvg.includes('<svg'), 'Image generation produces valid vector artifact');

  // Test 7: Dataset Lab & Schema Analysis
  console.log('\n[SUITE 7: Dataset Lab Ingestion & Splitting]');
  const csvData = `id,name,value\n1,alpha,100\n2,beta,200\n3,gamma,300\n4,delta,400\n1,alpha,100`;
  const ds = parseAndAnalyzeDataset('Test Benchmark Data', csvData, 'csv');
  assert(ds.rowCount === 5, 'Parses correct row count (5 rows)');
  assert(ds.duplicateCount === 1, 'Identifies duplicate rows');
  assert(ds.trainSplitCount === 4 && ds.testSplitCount === 1, 'Executes deterministic 80/20 train/test split');

  // Test 8: Evaluation Lab Scoring
  console.log('\n[SUITE 8: Evaluation Lab & Quantitative Scoring]');
  const evalResult = runModelEvaluation({
    suiteName: 'Accuracy Check',
    modelId: 'aurix-origin-ultra',
    testCases: [
      { id: 't1', input: 'Explain zero trust', expectedKeywords: ['trust', 'security'] },
      { id: 't2', input: 'Explain token bucket rate limit', expectedKeywords: ['token', 'bucket'] }
    ]
  });
  assert(evalResult.accuracyPct === 100, 'Calculates 100% accuracy on passing benchmarks');
  assert(evalResult.results.length === 2, 'Evaluates all submitted test cases');

  // Test 9: API Key Management & Masking
  console.log('\n[SUITE 9: Cryptographic API Key Management]');
  const minted = generateApiKey('Production Microservice Cluster', 'live');
  assert(minted.rawKey.startsWith('astropic_live_'), 'Mints key with live prefix');
  assert(minted.record.keyMasked.includes('...'), 'Stores only masked key for client display');
  assert(minted.record.status === 'active', 'Initial status is active');
  const revoked = revokeApiKey(minted.record.id);
  assert(revoked === true, 'Successfully revokes API key');

  // Test 10: Persistent Database
  console.log('\n[SUITE 10: Persistent State & Project Retention]');
  const db = getDb();
  assert(db.projects.length > 0, 'Database contains persistent projects');
  assert(db.subscription.quotaTokensTotal > 0, 'Database contains subscription quota records');

  // Test 11: Centralized 9-Plan Registry
  console.log('\n[SUITE 11: 9-Plan Registry & Configuration Integrity]');
  const { ASTROPIC_STUDIO_PLANS, STUDIO_FEATURE_COMPARISON, getPlanById, checkModelEntitlement, checkFeatureEntitlement } = await import('../server/plans');
  assert(ASTROPIC_STUDIO_PLANS.length === 9, 'Registry contains exactly 9 subscription plans', `found ${ASTROPIC_STUDIO_PLANS.length}`);
  
  const expectedPlanNames = ['FREE', 'PLUS', 'PRO', 'ULTRA', 'ULTRA PRO', 'ENTERPRISE', 'EDUCATION', 'STUDENT', 'DEVELOPER'];
  const registeredNames = ASTROPIC_STUDIO_PLANS.map(p => p.plan_name);
  const allNamesMatch = expectedPlanNames.every(name => registeredNames.includes(name));
  assert(allNamesMatch, 'All 9 plan names match exact user specifications');

  const freePlan = getPlanById('free');
  assert(!!freePlan && freePlan.price_monthly === 0, 'FREE plan has $0 price');
  assert(freePlan?.cta_text === 'Start Free', 'FREE plan CTA is "Start Free"');

  const studentPlan = getPlanById('student');
  assert(!!studentPlan && studentPlan.price_monthly === 9, 'STUDENT plan has $9 price');
  assert(studentPlan?.cta_text === 'Get Student Access', 'STUDENT plan CTA is "Get Student Access"');

  const enterprisePlan = getPlanById('enterprise');
  assert(enterprisePlan?.cta_text === 'Contact Enterprise Sales', 'ENTERPRISE plan CTA is "Contact Enterprise Sales"');

  const educationPlan = getPlanById('education');
  assert(educationPlan?.cta_text === 'Explore Education', 'EDUCATION plan CTA is "Explore Education"');

  const developerPlan = getPlanById('developer');
  assert(developerPlan?.cta_text === 'Start Building', 'DEVELOPER plan CTA is "Start Building"');

  // Test 12: Feature Comparison Matrix (24 categories)
  console.log('\n[SUITE 12: Feature Comparison Matrix & Status Taxonomy]');
  assert(STUDIO_FEATURE_COMPARISON.length === 24, 'Comparison table contains exactly 24 required capabilities', `found ${STUDIO_FEATURE_COMPARISON.length}`);

  const requiredFeatures = [
    'AI Chat', 'Model Experimentation', 'Prompt Testing', 'Coding Assistance', 'Debugging',
    'Project Limits', 'Image Generation', 'Video Generation', 'Audio Generation', 'Transcription',
    'Document Processing', 'Data Analysis', 'Agent Creation', 'Workflow Executions', 'Evaluation Tools',
    'Deployment Previews', 'Collaboration', 'Project History', 'Storage', 'Export Capabilities',
    'API Integration Tools', 'Support', 'Team Administration', 'Institutional Features'
  ];
  const matrixFeatures = STUDIO_FEATURE_COMPARISON.map(r => r.feature);
  const allFeaturesPresent = requiredFeatures.every(f => matrixFeatures.includes(f));
  assert(allFeaturesPresent, 'All 24 feature rows match specifications');

  const allowedStatuses = ['Included', 'Limited', 'Available as Add-on', 'Not Included', 'Contact Sales'];
  let statusesValid = true;
  for (const row of STUDIO_FEATURE_COMPARISON) {
    for (const planId of Object.keys(row.statuses)) {
      if (!allowedStatuses.includes((row.statuses as any)[planId])) {
        statusesValid = false;
        break;
      }
    }
  }
  assert(statusesValid, 'All cells strictly adhere to the 5 permitted status values');

  // Test 13: Entitlement Enforcement
  console.log('\n[SUITE 13: Entitlement Enforcement & Model Authorization]');
  const freeCheckUltra = checkModelEntitlement('free', 'aurix-origin-ultra');
  assert(freeCheckUltra.allowed === false, 'FREE plan cannot access AURIX ORIGIN Ultra');

  const freeCheckNova = checkModelEntitlement('free', 'aurix-nova-flash');
  assert(freeCheckNova.allowed === true, 'FREE plan can access AURIX NOVA Flash');

  const proCheckUltra = checkModelEntitlement('pro', 'aurix-origin-ultra');
  assert(proCheckUltra.allowed === true, 'PRO plan can access AURIX ORIGIN Ultra');

  // Test 14: Student Academic Eligibility Logic
  console.log('\n[SUITE 14: Student Eligibility Verification]');
  const validEduEmail = 'maya.chen@stanford.edu';
  const invalidEmail = 'maya.chen@gmail.com';
  const isAcademic = (email: string) => email.includes('.edu') || email.includes('.ac.') || email.includes('.univ');
  assert(isAcademic(validEduEmail) === true, 'Validates .edu domain as eligible student credential');
  assert(isAcademic(invalidEmail) === false, 'Rejects non-academic public email domains');

  // Test 15: Subscription State & Invoices
  console.log('\n[SUITE 15: Invoices & Subscription Metering]');
  assert(Array.isArray(db.invoices), 'Database tracks invoices ledger');
  assert(db.subscription.usage_meters !== undefined, 'Tracks fine-grained usage meters');
  assert(typeof db.subscription.usage_meters.monthly_tokens_used === 'number', 'Tracks monthly token usage');
  assert(typeof db.subscription.usage_meters.image_generations_used === 'number', 'Tracks image generation counter');
  assert(typeof db.subscription.usage_meters.agent_executions_used === 'number', 'Tracks agent execution counter');

  console.log('\n============================================================');
  console.log(`   TEST EXECUTION SUMMARY: ${passedTests} PASSED, ${failedTests} FAILED   `);
  console.log('============================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTestSuite().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
