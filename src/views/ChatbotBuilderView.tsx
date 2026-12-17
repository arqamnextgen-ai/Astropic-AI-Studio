import React, { useState } from 'react';
import { Model } from '../types';
import { MessageSquare, Send, Bot, Code, Settings, Plus, Sparkles, Check, Copy } from 'lucide-react';
import { executeChatCompletion } from '../services/api';

interface ChatbotBuilderProps {
  models: Model[];
}

export const ChatbotBuilderView: React.FC<ChatbotBuilderProps> = ({ models }) => {
  const [botName, setBotName] = useState('Astropic Executive Concierge');
  const [welcomeMessage, setWelcomeMessage] = useState(
    'Welcome to Astropic AI Studio. How may I assist your engineering workflows today?'
  );
  const [instructions, setInstructions] = useState(
    'You are the Astropic Executive Concierge. Guide developers through model selection, prompt design, and agent topology with high technical precision and polite luxury tone.'
  );
  const [selectedModelId, setSelectedModelId] = useState(models[0]?.id || 'astropic-origin-ultra');
  const [approvedTools, setApprovedTools] = useState<string[]>(['calculator', 'knowledge_search']);
  const [knowledgeFiles, setKnowledgeFiles] = useState<string[]>(['Astropic-Architecture.pdf', 'Model-Matrix.json']);
  const [newFile, setNewFile] = useState('');

  // Live test chat state
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'assistant', text: welcomeMessage }
  ]);
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'test' | 'embed' | 'api'>('test');
  const [copied, setCopied] = useState(false);

  const availableToolsList = ['calculator', 'knowledge_search', 'web_simulator', 'code_runner'];

  const toggleTool = (tool: string) => {
    if (approvedTools.includes(tool)) {
      setApprovedTools(approvedTools.filter(t => t !== tool));
    } else {
      setApprovedTools([...approvedTools, tool]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || chatLoading) return;
    const userMsg = inputText.trim();
    setInputText('');
    const newChat = [...messages, { role: 'user' as const, text: userMsg }];
    setMessages(newChat);
    setChatLoading(true);

    try {
      const resp = await executeChatCompletion({
        model: selectedModelId,
        messages: [
          { role: 'system', content: instructions },
          ...newChat.map(m => ({ role: m.role, content: m.text }))
        ],
        temperature: 0.7
      });
      const assistantReply = resp.choices[0]?.message?.content || 'I am ready to assist.';
      setMessages([...newChat, { role: 'assistant', text: assistantReply }]);
    } catch (err: any) {
      setMessages([...newChat, { role: 'assistant', text: `[Error]: ${err.message}` }]);
    } finally {
      setChatLoading(false);
    }
  };

  const embedSnippet = `<!-- ASTROPIC AI STUDIO EMBEDDABLE CHATBOT WIDGET -->
<script 
  src="https://cdn.astropic.ai/widgets/v1/chat.js"
  data-chatbot-id="bot_${botName.toLowerCase().replace(/[^a-z0-9]/g, '_')}"
  data-theme="luxury-ivory"
  data-accent="#8b0000"
  async>
</script>`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Chatbot Builder</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Configure conversational personas, bind knowledge sources, approve runtime tools, and deploy embeddable widgets.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="tag-prestige">STATUS: CONFIGURED</span>
          <button className="btn-standard btn-primary">
            <span>Publish Chatbot</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 1fr) minmax(360px, 1fr)', gap: '24px' }}>
        {/* Left Column: Configuration Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Chatbot Name & Identity
            </label>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '4px' }}
              value={botName}
              onChange={e => setBotName(e.target.value)}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Underlying Foundation Model
            </label>
            <select
              className="form-select"
              style={{ marginTop: '4px' }}
              value={selectedModelId}
              onChange={e => setSelectedModelId(e.target.value)}
            >
              {models.map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.family})</option>
              ))}
            </select>
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Welcome Message
            </label>
            <input
              type="text"
              className="form-input"
              style={{ marginTop: '4px' }}
              value={welcomeMessage}
              onChange={e => {
                setWelcomeMessage(e.target.value);
                if (messages.length === 1) {
                  setMessages([{ role: 'assistant', text: e.target.value }]);
                }
              }}
            />
          </div>

          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              System Persona & Operational Guardrails
            </label>
            <textarea
              className="form-textarea"
              rows={4}
              style={{ marginTop: '4px' }}
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
            />
          </div>

          {/* Approved Tools */}
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Approved Sandboxed Tools
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {availableToolsList.map(t => {
                const active = approvedTools.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => toggleTool(t)}
                    className="btn-standard"
                    style={{
                      height: '28px',
                      padding: '0 10px',
                      fontSize: '11px',
                      backgroundColor: active ? 'var(--quantum-azure-subtle)' : '#ffffff',
                      color: active ? 'var(--quantum-azure)' : 'var(--text-secondary)',
                      border: `1px solid ${active ? 'var(--quantum-azure-border)' : 'var(--hairline-silk-strong)'}`
                    }}
                  >
                    {active ? '✓' : '+'} {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Knowledge Files */}
          <div className="astropic-card" style={{ padding: '16px 20px' }}>
            <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Knowledge Base Documents (RAG)
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              {knowledgeFiles.map((f, i) => (
                <span key={i} className="tag-developer" style={{ padding: '4px 8px' }}>
                  📄 {f}
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Add document or index name..."
                value={newFile}
                onChange={e => setNewFile(e.target.value)}
                style={{ fontSize: '12px', padding: '6px 10px' }}
              />
              <button
                onClick={() => {
                  if (newFile.trim()) {
                    setKnowledgeFiles([...knowledgeFiles, newFile.trim()]);
                    setNewFile('');
                  }
                }}
                className="btn-standard btn-secondary"
                style={{ height: '32px' }}
              >
                <Plus size={12} /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Sandbox & Embed Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Tab Selector */}
          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--hairline-silk)', paddingBottom: '8px' }}>
            <button
              onClick={() => setActiveTab('test')}
              className={`btn-standard ${activeTab === 'test' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '30px', fontSize: '12px' }}
            >
              Interactive Test Sandbox
            </button>
            <button
              onClick={() => setActiveTab('embed')}
              className={`btn-standard ${activeTab === 'embed' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ height: '30px', fontSize: '12px' }}
            >
              Embed Widget Snippet
            </button>
          </div>

          {activeTab === 'test' && (
            <div className="astropic-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '480px' }}>
              {/* Bot Header in Chat */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                paddingBottom: '12px',
                borderBottom: '1px solid var(--hairline-silk)',
                marginBottom: '12px'
              }}>
                <div className="gradient-monogram" style={{ width: '28px', height: '28px', fontSize: '13px' }}>A</div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 600 }}>{botName}</h4>
                  <span style={{ fontSize: '11px', color: 'var(--success)' }}>● Active in Sandbox</span>
                </div>
              </div>

              {/* Chat Message Stream */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto', maxHeight: '420px', paddingRight: '4px' }}>
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                      maxWidth: '82%',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      lineHeight: 1.55,
                      backgroundColor: m.role === 'user' ? 'var(--crimson-prestige)' : 'var(--canvas-card-subtle)',
                      color: m.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                      border: m.role === 'assistant' ? '1px solid var(--hairline-silk)' : 'none'
                    }}
                  >
                    {m.text}
                  </div>
                ))}
                {chatLoading && (
                  <div style={{ alignSelf: 'flex-start', fontSize: '12px', color: 'var(--text-muted)' }}>
                    {botName} is thinking...
                  </div>
                )}
              </div>

              {/* Input Box */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--hairline-silk)' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Test a query against your configured bot..."
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                />
                <button onClick={handleSendMessage} disabled={chatLoading} className="btn-standard btn-primary">
                  <Send size={14} />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'embed' && (
            <div className="astropic-card" style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Embed Widget HTML</h4>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(embedSnippet);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="btn-standard btn-secondary"
                  style={{ height: '26px', fontSize: '11px' }}
                >
                  {copied ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy Snippet'}</span>
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Paste this script into the <code>&lt;body&gt;</code> of any web page. Client credentials are gated via scoped session tokens with zero secret key leakage.
              </p>
              <pre className="code-editor-box" style={{ fontSize: '12px' }}>
                {embedSnippet}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
