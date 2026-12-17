import React, { useState } from 'react';
import { Model } from '../types';
import { executeAgentWorkflow } from '../services/api';
import {
  Bot,
  Play,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  Clock,
  Layers,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Plus,
  Trash2,
  Terminal
} from 'lucide-react';

interface AgentBuilderProps {
  models: Model[];
}

interface NodeItem {
  id: string;
  type: 'Input' | 'Retrieval' | 'Model' | 'Tool' | 'Condition' | 'Transform' | 'HumanApproval' | 'Verification' | 'Output';
  title: string;
  config: Record<string, any>;
}

export const AgentBuilderView: React.FC<AgentBuilderProps> = ({ models }) => {
  const [agentName, setAgentName] = useState('Autonomous Systems & Code Synthesizer');
  const [initialInput, setInitialInput] = useState(
    'Synthesize a distributed rate-limiting middleware in TypeScript and verify safety criteria.'
  );

  const [nodes, setNodes] = useState<NodeItem[]>([
    { id: 'node_1', type: 'Input', title: 'Task Definition', config: { prompt: '' } },
    { id: 'node_2', type: 'Retrieval', title: 'Fetch Architectural Context', config: { source: 'Astropic Security Handbook' } },
    { id: 'node_3', type: 'Model', title: 'Synthesize Solution', config: { modelId: 'astropic-genesis-coder', temperature: 0.3 } },
    { id: 'node_4', type: 'Tool', title: 'Run Sandbox Verification', config: { tool: 'code_runner' } },
    { id: 'node_5', type: 'HumanApproval', title: 'Operator Production Sign-off', config: { requiredRole: 'Lead Architect' } },
    { id: 'node_6', type: 'Verification', title: 'Safety & Policy Assertion', config: { checkPii: true } },
    { id: 'node_7', type: 'Output', title: 'Final Artifact Delivery', config: { format: 'structured_json' } }
  ]);

  const [running, setRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<any>(null);
  const [selectedNodeLogs, setSelectedNodeLogs] = useState<string[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const handleRunWorkflow = async (approvedId?: string) => {
    setRunning(true);
    try {
      const resp = await executeAgentWorkflow(nodes, initialInput, approvedId);
      setExecutionResult(resp);
      if (resp.stepResults && resp.stepResults.length > 0) {
        setSelectedNodeLogs(resp.stepResults[0].logs);
        setActiveNodeId(resp.stepResults[0].nodeId);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setRunning(false);
    }
  };

  const handleOperatorApprove = (nodeId: string) => {
    handleRunWorkflow(nodeId);
  };

  const addNode = (type: NodeItem['type']) => {
    const newId = `node_${Date.now()}`;
    const newNode: NodeItem = {
      id: newId,
      type,
      title: `${type} Node Step`,
      config: type === 'Model' ? { modelId: 'astropic-synapse-agent' } : { tool: 'calculator' }
    };
    setNodes([...nodes, newNode]);
  };

  const removeNode = (id: string) => {
    if (nodes.length <= 2) return;
    setNodes(nodes.filter(n => n.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Visual Agent Builder & DAG Runtime</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Construct directed graph autonomous workflows with real sandboxed tool execution and human-in-the-loop approval gates.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={() => addNode('Tool')} className="btn-standard btn-secondary">
            <Plus size={13} /> Add Tool Node
          </button>
          <button onClick={() => addNode('HumanApproval')} className="btn-standard btn-secondary">
            <UserCheck size={13} /> Add Approval Gate
          </button>
          <button onClick={() => handleRunWorkflow()} disabled={running} className="btn-standard btn-primary">
            {running ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>Execute Agent Workflow</span>
          </button>
        </div>
      </div>

      {/* Input Directive Box */}
      <div className="astropic-card" style={{ padding: '16px 20px' }}>
        <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          Agent Primary Objective / Input Directive
        </label>
        <input
          type="text"
          className="form-input"
          style={{ marginTop: '6px' }}
          value={initialInput}
          onChange={e => setInitialInput(e.target.value)}
        />
      </div>

      {/* DAG Node Graph Layout */}
      <div className="astropic-card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h4 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Directed Acyclic Graph (DAG) Pipeline Sequence
          </h4>
          <span className="tag-developer">{nodes.length} SEQUENTIAL NODES</span>
        </div>

        {/* Horizontal Node Flow with Arrows */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto', paddingBottom: '16px' }}>
          {nodes.map((node, idx) => {
            const stepResult = executionResult?.stepResults?.find((r: any) => r.nodeId === node.id);
            const isWaiting = stepResult?.status === 'waiting_approval';
            const isDone = stepResult?.status === 'completed';
            const isFailed = stepResult?.status === 'failed';

            return (
              <React.Fragment key={node.id}>
                <div
                  onClick={() => {
                    if (stepResult) {
                      setSelectedNodeLogs(stepResult.logs);
                      setActiveNodeId(node.id);
                    }
                  }}
                  style={{
                    minWidth: '180px',
                    padding: '14px',
                    background: isWaiting
                      ? 'var(--warning-subtle)'
                      : isDone
                      ? '#ffffff'
                      : 'var(--canvas-card-subtle)',
                    borderRadius: '8px',
                    border: `1.5px solid ${
                      isWaiting
                        ? 'var(--warning)'
                        : isDone
                        ? 'var(--success)'
                        : activeNodeId === node.id
                        ? 'var(--crimson-prestige)'
                        : 'var(--hairline-silk-strong)'
                    }`,
                    boxShadow: 'var(--shadow-subtle)',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span className="tag-developer" style={{ fontSize: '9.5px' }}>
                      {node.type}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeNode(node.id);
                      }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>

                  <strong style={{ fontSize: '12px', display: 'block', marginBottom: '4px' }}>
                    {node.title}
                  </strong>

                  {/* Status Indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', marginTop: '8px' }}>
                    {isDone && <span style={{ color: 'var(--success)', fontWeight: 600 }}>✓ Completed</span>}
                    {isWaiting && <span style={{ color: 'var(--warning)', fontWeight: 600 }}>⏳ Approval Req</span>}
                    {isFailed && <span style={{ color: 'var(--error)', fontWeight: 600 }}>✕ Failed</span>}
                    {!stepResult && <span style={{ color: 'var(--text-muted)' }}>Idle</span>}
                  </div>

                  {/* Operator Human Approval Button */}
                  {isWaiting && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOperatorApprove(node.id);
                      }}
                      className="btn-standard btn-primary"
                      style={{ height: '26px', fontSize: '11px', width: '100%', marginTop: '8px' }}
                    >
                      <UserCheck size={12} /> Approve Action
                    </button>
                  )}
                </div>

                {idx < nodes.length - 1 && (
                  <ArrowRight size={18} color="var(--hairline-silk-strong)" style={{ flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Execution Results & Console Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Step Output Panel */}
        <div className="astropic-card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Pipeline Execution Artifact</h4>
            {executionResult && (
              <span className="tag-prestige">
                TOTAL: {executionResult.totalDurationMs}ms
              </span>
            )}
          </div>

          <div style={{
            flex: 1,
            minHeight: '260px',
            background: 'var(--canvas-card-subtle)',
            borderRadius: '6px',
            padding: '12px',
            fontSize: '12.5px',
            fontFamily: 'var(--font-mono)',
            overflowY: 'auto',
            maxHeight: '380px'
          }}>
            {running ? (
              <div style={{ color: 'var(--quantum-azure)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RotateCcw size={14} className="spin" />
                <span>Stepping through DAG nodes...</span>
              </div>
            ) : executionResult ? (
              <pre>{JSON.stringify(executionResult.finalOutput, null, 2)}</pre>
            ) : (
              <span style={{ color: 'var(--text-muted)' }}>
                Click "Execute Agent Workflow" to run this multi-step pipeline.
              </span>
            )}
          </div>
        </div>

        {/* Telemetry Logs */}
        <div className="astropic-card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Terminal size={15} color="var(--quantum-azure)" />
            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Node Telemetry & Audit Logs</h4>
          </div>

          <div className="code-editor-box" style={{ flex: 1, minHeight: '260px', maxHeight: '380px', overflowY: 'auto' }}>
            {selectedNodeLogs.length > 0 ? (
              selectedNodeLogs.map((log, i) => (
                <div key={i} style={{ fontSize: '11.5px', lineHeight: 1.6 }}>{log}</div>
              ))
            ) : (
              <div style={{ color: '#64748b', fontSize: '12px' }}>
                Select a completed or executing node above to inspect its real-time audit logs.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
