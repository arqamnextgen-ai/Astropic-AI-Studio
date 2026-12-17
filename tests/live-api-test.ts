async function runLiveTests() {
  console.log('--- Testing live HTTP endpoints on port 3001 ---');

  // 1. Downgrade to Free
  const r1 = await fetch('http://localhost:3001/api/v1/billing/subscription/cancel', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cancel_immediately: true })
  });
  const data1 = await r1.json();
  console.log('1. Downgrade to Free:', data1.subscription.plan_id === 'free' ? 'PASS' : 'FAIL');

  // 2. Attempt to call ORIGIN Ultra on Free plan (should be 403 Forbidden)
  const r2 = await fetch('http://localhost:3001/api/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'aurix-origin-ultra',
      messages: [{ role: 'user', content: 'test restricted model' }]
    })
  });
  const data2 = await r2.json();
  console.log('2. Restricted Model Check (HTTP 403):', r2.status === 403 && data2.error === 'MODEL_ACCESS_RESTRICTED' ? 'PASS' : 'FAIL', `status=${r2.status}`);

  // 3. Attempt to call NOVA Flash on Free plan (should be 200 OK)
  const r3 = await fetch('http://localhost:3001/api/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'aurix-nova-flash',
      messages: [{ role: 'user', content: 'test allowed model' }]
    })
  });
  console.log('3. Allowed Model Check (HTTP 200):', r3.status === 200 ? 'PASS' : 'FAIL');

  // 4. Upgrade to PRO with simulated verified payment
  const r4 = await fetch('http://localhost:3001/api/v1/billing/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      plan_id: 'pro',
      billing_cycle: 'monthly',
      payment_method: { card_number: '4242424242424242' }
    })
  });
  const data4 = await r4.json();
  console.log('4. Checkout PRO Plan:', data4.success === true && data4.subscription.plan_id === 'pro' ? 'PASS' : 'FAIL');

  // 5. Verify ORIGIN Ultra now succeeds under PRO plan
  const r5 = await fetch('http://localhost:3001/api/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'aurix-origin-ultra',
      messages: [{ role: 'user', content: 'test newly unlocked model' }]
    })
  });
  console.log('5. Unlocked Model Check under PRO (HTTP 200):', r5.status === 200 ? 'PASS' : 'FAIL');

  // 6. Test Invoices API
  const r6 = await fetch('http://localhost:3001/api/v1/billing/invoices');
  const data6 = await r6.json();
  console.log('6. Invoices Ledger Tracked:', data6.invoices.length > 0 ? 'PASS' : 'FAIL');

  console.log('--- ALL LIVE HTTP API TESTS COMPLETED ---');
}

runLiveTests().catch(console.error);
