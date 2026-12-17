import React, { useState, useEffect } from 'react';
import { ApiKeyItem, UsageAnalytics, SubscriptionInfo } from '../types';
import { fetchApiKeys, createApiKey, revokeApiKey, fetchUsage, fetchSubscription, upgradeSubscription } from '../services/api';
import { Key, Plus, Trash2, Check, Copy, DollarSign, Activity, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

export const DeveloperPortalView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'keys' | 'usage' | 'subscription'>('keys');
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [usage, setUsage] = useState<UsageAnalytics | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);

  // New key modal / form
  const [keyName, setKeyName] = useState('');
  const [keyEnv, setKeyEnv] = useState<'live' | 'test'>('live');
  const [createdRawKey, setCreatedRawKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [k, u, s] = await Promise.all([fetchApiKeys(), fetchUsage(), fetchSubscription()]);
      setKeys(k);
      setUsage(u);
      setSubscription(s);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerateKey = async () => {
    if (!keyName.trim()) return;
    setLoading(true);
    try {
      const resp = await createApiKey({
        name: keyName.trim(),
        env: keyEnv,
        scopes: ['models:read', 'chat:write', 'agents:write', 'code:execute']
      });
      setCreatedRawKey(resp.rawKey);
      setKeyName('');
      loadData();
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async (id: string) => {
    if (confirm('Revoke this API Key permanently? Applications using it will immediately be rejected.')) {
      await revokeApiKey(id);
      loadData();
    }
  };

  const handleUpgradeTier = async (tier: 'developer' | 'pro' | 'enterprise') => {
    const updated = await upgradeSubscription(tier);
    setSubscription(updated);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Developer Portal & Billing</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Cryptographic API key issuance, token consumption analytics, rate limits, and subscription tier management.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {subscription && (
            <span className="tag-prestige">
              TIER: {subscription.tier.toUpperCase()} ({subscription.status.toUpperCase()})
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--hairline-silk)', paddingBottom: '8px' }}>
        <button
          onClick={() => setActiveTab('keys')}
          className={`btn-standard ${activeTab === 'keys' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Key size={14} /> API Keys ({keys.length})
        </button>
        <button
          onClick={() => setActiveTab('usage')}
          className={`btn-standard ${activeTab === 'usage' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Activity size={14} /> Usage Metering
        </button>
        <button
          onClick={() => setActiveTab('subscription')}
          className={`btn-standard ${activeTab === 'subscription' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <DollarSign size={14} /> Subscription & Quotas
        </button>
      </div>

      {/* Tab Content: API Keys matching Image 3 */}
      {activeTab === 'keys' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Header row matching Image 3 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b' }}>API Keys</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => alert('API Quickstart: Pass Authorization: Bearer <key> in headers to /api/v1/chat/completions')}
                className="btn-standard btn-secondary"
                style={{ height: '34px', fontSize: '12.5px', borderRadius: '18px', padding: '0 14px' }}
              >
                <span>📄 API quickstart</span>
              </button>
              <button
                onClick={() => {
                  const name = prompt('Enter a name for the new API Key:', 'Default AURIX API Key');
                  if (name) {
                    setKeyName(name);
                    setTimeout(() => handleGenerateKey(), 50);
                  }
                }}
                className="btn-standard btn-primary"
                style={{ height: '34px', fontSize: '12.5px', borderRadius: '18px', padding: '0 16px' }}
              >
                <span>+ Create API key</span>
              </button>
            </div>
          </div>

          {/* Filter Bar matching Image 3 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: '#64748b' }}>Group by</span>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontWeight: 500 }}>
                <input type="radio" name="groupby" defaultChecked />
                <span>API Key</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#64748b' }}>
                <input type="radio" name="groupby" />
                <span>Project</span>
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#64748b' }}>Filter by</span>
              <select className="form-select" style={{ width: 'auto', padding: '4px 10px', fontSize: '12px', borderRadius: '8px' }}>
                <option>All projects</option>
                <option>Default AURIX Project</option>
                <option>Enterprise Intelligence Core</option>
              </select>
            </div>
          </div>

          {/* Created Raw Key Banner */}
          {createdRawKey && (
            <div style={{
              background: '#fef3c7',
              border: '1px solid #f59e0b',
              padding: '16px',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b45309', fontWeight: 600 }}>
                <AlertCircle size={16} />
                <span>Save Your Secret API Key (Shown Strictly Once)</span>
              </div>
              <p style={{ fontSize: '12px', color: '#92400e' }}>
                Copy this key now. For your security, ASTROPIC only stores its SHA-256 hash and cannot reveal it again.
              </p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <code style={{
                  flex: 1,
                  background: '#ffffff',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  border: '1px solid #fcd34d'
                }}>
                  {createdRawKey}
                </code>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(createdRawKey);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="btn-standard btn-primary"
                  style={{ height: '36px' }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy Key'}</span>
                </button>
                <button
                  onClick={() => setCreatedRawKey(null)}
                  className="btn-standard btn-secondary"
                  style={{ height: '36px' }}
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Keys Table matching Image 3 */}
          <div className="astropic-card" style={{ padding: '0', overflow: 'hidden', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                  <th style={{ padding: '12px 16px', fontWeight: 500 }}>Key</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500 }}>Project</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500 }}>Created</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500 }}>Billing Tier</th>
                  <th style={{ padding: '12px 16px', fontWeight: 500, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {keys.map(k => (
                  <tr key={k.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#0284c7', fontWeight: 500, cursor: 'pointer' }}>
                        ...{k.keyMasked.slice(-4)}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                        {k.name}
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#0284c7', fontWeight: 500 }}>Default AURIX Project</div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>gen-lang-client-0737888245</div>
                    </td>
                    <td style={{ padding: '14px 16px', color: '#475569' }}>
                      {new Date(k.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ color: '#0284c7', fontWeight: 500 }}>Set up billing</div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>Free tier</div>
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                        <button
                          title="Copy Key Hash"
                          onClick={() => {
                            navigator.clipboard.writeText(k.keyMasked);
                            alert('Masked token copied');
                          }}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                        >
                          <Copy size={15} />
                        </button>
                        <button
                          title="Billing info"
                          onClick={() => setActiveTab('subscription')}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                        >
                          <DollarSign size={15} />
                        </button>
                        <button
                          title="View Usage"
                          onClick={() => setActiveTab('usage')}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
                        >
                          <Activity size={15} />
                        </button>
                        <button
                          title="Revoke Key"
                          onClick={() => handleRevoke(k.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Can't find your API keys here banner matching Image 3 */}
          <div style={{
            textAlign: 'center',
            padding: '48px 24px',
            maxWidth: '560px',
            margin: '20px auto 0 auto'
          }}>
            {/* Sparkle 4-point outline icon */}
            <div style={{ display: 'inline-block', marginBottom: '14px' }}>
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" stroke="#94a3b8" strokeWidth="2.5">
                <path d="M50 0 C50 30 70 50 100 50 C70 50 50 70 50 100 C50 70 30 50 0 50 C30 50 50 30 50 0 Z" />
              </svg>
            </div>

            <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b', marginBottom: '8px' }}>
              Can't find your API keys here?
            </h4>
            <p style={{ fontSize: '12.5px', color: '#64748b', lineHeight: 1.6, marginBottom: '20px' }}>
              This list only shows API keys for projects imported into Astropic AI Studio. Import other projects to manage their associated API Keys.{' '}
              <span style={{ color: '#0284c7', cursor: 'pointer' }}>Learn more</span>
            </p>

            <button
              onClick={() => alert('Project Import: Enter external Google Cloud / AURIX Project ID to import keys.')}
              className="btn-standard btn-secondary"
              style={{ borderRadius: '18px', padding: '0 20px', height: '36px', fontSize: '13px' }}
            >
              Import projects
            </button>
          </div>
        </div>
      )}

      {/* Tab Content: Usage Metering */}
      {activeTab === 'usage' && usage && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Key Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <div className="astropic-card" style={{ padding: '20px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Invocations</span>
              <div style={{ fontSize: '32px', fontWeight: 700, marginTop: '4px' }}>{usage.totalRequests}</div>
            </div>
            <div className="astropic-card" style={{ padding: '20px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Tokens Metered</span>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--crimson-prestige)', marginTop: '4px' }}>
                {usage.totalTokens.toLocaleString()}
              </div>
            </div>
            <div className="astropic-card" style={{ padding: '20px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Incurred Cost</span>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--success)', marginTop: '4px' }}>
                ${usage.totalCostUsd.toFixed(4)}
              </div>
            </div>
            <div className="astropic-card" style={{ padding: '20px' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Latency</span>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--quantum-azure)', marginTop: '4px' }}>
                {usage.avgLatencyMs} ms
              </div>
            </div>
          </div>

          {/* Usage Table */}
          <div className="astropic-card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--hairline-silk)' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 600 }}>Recent Telemetry Records</h4>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ background: 'var(--canvas-card-subtle)', borderBottom: '1px solid var(--hairline-silk-strong)', textAlign: 'left' }}>
                  <th style={{ padding: '10px 16px' }}>Timestamp</th>
                  <th style={{ padding: '10px 16px' }}>Model</th>
                  <th style={{ padding: '10px 16px' }}>Prompt Tokens</th>
                  <th style={{ padding: '10px 16px' }}>Completion Tokens</th>
                  <th style={{ padding: '10px 16px' }}>Latency</th>
                  <th style={{ padding: '10px 16px' }}>Cost</th>
                </tr>
              </thead>
              <tbody>
                {usage.recentRecords.map((r, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--hairline-silk)' }}>
                    <td style={{ padding: '10px 16px', color: 'var(--text-muted)' }}>{new Date(r.timestamp).toLocaleTimeString()}</td>
                    <td style={{ padding: '10px 16px', fontWeight: 600 }}>{r.modelId}</td>
                    <td style={{ padding: '10px 16px' }}>{r.promptTokens}</td>
                    <td style={{ padding: '10px 16px' }}>{r.completionTokens}</td>
                    <td style={{ padding: '10px 16px' }}>{r.latencyMs} ms</td>
                    <td style={{ padding: '10px 16px', color: 'var(--success)', fontWeight: 600 }}>${r.costUsd.toFixed(5)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content: Subscription & Quotas */}
      {activeTab === 'subscription' && subscription && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {/* Developer Free */}
          <div className="astropic-card" style={{
            padding: '24px',
            border: subscription.tier === 'developer' ? '2px solid var(--crimson-prestige)' : '1px solid var(--hairline-silk)'
          }}>
            <span className="tag-developer" style={{ marginBottom: '8px' }}>ENTRY TIER</span>
            <h3 style={{ fontSize: '20px', fontWeight: 600 }}>Developer Free</h3>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', margin: '8px 0 16px 0' }}>
              Standard access for individuals and early prototypes.
            </p>
            <div style={{ fontSize: '28px', fontWeight: 700, marginBottom: '16px' }}>$0 <span style={{ fontSize: '12px', fontWeight: 400 }}>/ month</span></div>
            <ul style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', listStyle: 'none' }}>
              <li>✓ 10,000,000 Monthly Tokens</li>
              <li>✓ Access to NOVA Flash & QUANTA</li>
              <li>✓ 300 Requests / minute</li>
              <li>✓ Community Support</li>
            </ul>
            <button
              onClick={() => handleUpgradeTier('developer')}
              disabled={subscription.tier === 'developer'}
              className="btn-standard btn-secondary"
              style={{ width: '100%' }}
            >
              {subscription.tier === 'developer' ? 'Active Plan' : 'Select Plan'}
            </button>
          </div>

          {/* Pro Tier */}
          <div className="astropic-card" style={{
            padding: '24px',
            border: subscription.tier === 'pro' ? '2px solid var(--crimson-prestige)' : '1px solid var(--hairline-silk)',
            position: 'relative'
          }}>
            <span className="tag-prestige" style={{ marginBottom: '8px' }}>POPULAR FOR TEAMS</span>
            <h3 style={{ fontSize: '20px', fontWeight: 600 }}>Astropic Pro</h3>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', margin: '8px 0 16px 0' }}>
              Production scale for growing AI engineering organizations.
            </p>
            <div style={{ fontSize: '28px', fontWeight: 700, marginBottom: '16px' }}>$199 <span style={{ fontSize: '12px', fontWeight: 400 }}>/ month</span></div>
            <ul style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', listStyle: 'none' }}>
              <li>✓ 50,000,000 Monthly Tokens</li>
              <li>✓ Full Access to all 11 Architectures</li>
              <li>✓ 1,200 Requests / minute</li>
              <li>✓ Agent DAG Runtime & Sandboxes</li>
              <li>✓ Priority Email & Chat Support</li>
            </ul>
            <button
              onClick={() => handleUpgradeTier('pro')}
              disabled={subscription.tier === 'pro'}
              className="btn-standard btn-primary"
              style={{ width: '100%' }}
            >
              {subscription.tier === 'pro' ? 'Active Plan' : 'Upgrade to Pro'}
            </button>
          </div>

          {/* Enterprise Falcon */}
          <div className="astropic-card" style={{
            padding: '24px',
            border: subscription.tier === 'enterprise' ? '2px solid var(--crimson-prestige)' : '1px solid var(--hairline-silk)'
          }}>
            <span className="tag-developer" style={{ marginBottom: '8px' }}>MISSION CRITICAL</span>
            <h3 style={{ fontSize: '20px', fontWeight: 600 }}>Enterprise Falcon</h3>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', margin: '8px 0 16px 0' }}>
              Dedicated compute clusters with custom SLA guarantees.
            </p>
            <div style={{ fontSize: '28px', fontWeight: 700, marginBottom: '16px' }}>Custom</div>
            <ul style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', listStyle: 'none' }}>
              <li>✓ 500,000,000+ Tokens Included</li>
              <li>✓ Dedicated Private Pod Deployments</li>
              <li>✓ Unlimited Throughput / Custom Rate Limits</li>
              <li>✓ 99.99% Guaranteed SLA</li>
              <li>✓ 24/7 Dedicated Systems Engineer</li>
            </ul>
            <button
              onClick={() => handleUpgradeTier('enterprise')}
              disabled={subscription.tier === 'enterprise'}
              className="btn-standard btn-secondary"
              style={{ width: '100%' }}
            >
              {subscription.tier === 'enterprise' ? 'Active Plan' : 'Contact Sales'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
