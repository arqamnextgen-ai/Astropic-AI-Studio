import React, { useState } from 'react';
import { Cloud, Server, Download, Check, Copy, Terminal, Shield, ArrowRight } from 'lucide-react';

export const DeploymentsView: React.FC = () => {
  const [targetEnv, setTargetEnv] = useState<'docker' | 'k8s' | 'serverless'>('docker');
  const [copied, setCopied] = useState(false);

  const dockerfileSnippet = `# ASTROPIC AI STUDIO — Enterprise Production Container
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/server ./server
RUN npm ci --only=production
EXPOSE 3000
CMD ["npm", "run", "server"]`;

  const k8sSnippet = `# ASTROPIC Pod Deployment Manifest
apiVersion: apps/v1
kind: Deployment
metadata:
  name: astropic-ai-studio-gateway
  namespace: astropic-production
spec:
  replicas: 3
  selector:
    matchLabels:
      app: astropic-gateway
  template:
    metadata:
      labels:
        app: astropic-gateway
    spec:
      containers:
      - name: gateway
        image: registry.astropic.ai/core/studio:v1.0.0
        ports:
        - containerPort: 3001
        env:
        - name: ASTROPIC_CLUSTER_TIER
          value: "enterprise_falcon"
        resources:
          limits:
            memory: "512Mi"
            cpu: "1000m"`;

  const getActiveSnippet = () => {
    return targetEnv === 'k8s' ? k8sSnippet : dockerfileSnippet;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Deployments & Cloud Configuration</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Export verified production containers, Kubernetes manifests, and cloud runtime configurations for ASTROPIC AI STUDIO.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="tag-developer">DOCKER READY</span>
          <span className="tag-prestige">K8S VERIFIED</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) minmax(400px, 1.2fr)', gap: '20px' }}>
        {/* Left Column: Target Environments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>Deployment Target</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { id: 'docker', title: 'Standalone Docker Container', desc: 'Single-container bundle with frontend, backend, and gateway.' },
                { id: 'k8s', title: 'Kubernetes Cluster Manifest', desc: 'Multi-replica deployment with health checks and secret management.' },
                { id: 'serverless', title: 'Serverless Edge Gateway', desc: 'Distributed low-latency deployment for edge invocations.' }
              ].map(item => (
                <div
                  key={item.id}
                  onClick={() => setTargetEnv(item.id as any)}
                  style={{
                    padding: '12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    background: targetEnv === item.id ? 'var(--canvas-card-subtle)' : '#ffffff',
                    border: `1.5px solid ${targetEnv === item.id ? 'var(--crimson-prestige)' : 'var(--hairline-silk)'}`
                  }}
                >
                  <strong style={{ fontSize: '13px', display: 'block', marginBottom: '2px' }}>{item.title}</strong>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="astropic-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Shield size={16} color="var(--success)" />
              <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Zero-Secret Guarantee</h4>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              All exportable bundles strictly omit plain-text private keys. Environment secrets are injected exclusively at runtime via secure orchestration layers.
            </p>
          </div>
        </div>

        {/* Right Column: Code Manifest Preview */}
        <div className="astropic-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>
              {targetEnv === 'k8s' ? 'deployment.yaml' : 'Dockerfile'}
            </h4>
            <button
              onClick={() => {
                navigator.clipboard.writeText(getActiveSnippet());
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="btn-standard btn-secondary"
              style={{ height: '26px', fontSize: '11px' }}
            >
              {copied ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <pre className="code-editor-box" style={{ flex: 1, minHeight: '360px', fontSize: '12px' }}>
            {getActiveSnippet()}
          </pre>
        </div>
      </div>
    </div>
  );
};
