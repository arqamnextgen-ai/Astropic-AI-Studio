import React, { useState } from 'react';
import { processMultimodal } from '../services/api';
import { Eye, Image, Mic, Volume2, Upload, Play, Check, RotateCcw, Sparkles } from 'lucide-react';

export const MultimodalStudioView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ocr' | 'image_gen' | 'audio' | 'speech'>('ocr');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // OCR state
  const [uploadedFile, setUploadedFile] = useState<string>('sample_spec_sheet.png');

  // Image Gen state
  const [imagePrompt, setImagePrompt] = useState(
    'Astropic flagship quantum computing accelerator core in deep crimson and cyan vector luxury style'
  );

  // Audio / Speech state
  const [speechText, setSpeechText] = useState(
    'Astropic foundation models deliver sub-150 millisecond inference with cryptographic isolation.'
  );

  const handleProcess = async () => {
    setLoading(true);
    setResult(null);

    try {
      if (activeTab === 'ocr') {
        const resp = await processMultimodal({
          modality: 'vision_ocr',
          imageFileName: uploadedFile
        });
        setResult(resp);
      } else if (activeTab === 'image_gen') {
        const resp = await processMultimodal({
          modality: 'image_gen',
          prompt: imagePrompt
        });
        setResult(resp);
      } else if (activeTab === 'speech') {
        const resp = await processMultimodal({
          modality: 'speech_synth',
          prompt: speechText
        });
        setResult(resp);
      } else if (activeTab === 'audio') {
        const resp = await processMultimodal({
          modality: 'audio_transcribe'
        });
        setResult(resp);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="workspace-topbar">
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Multimodal Studio</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Experiment with high-fidelity visual understanding, document OCR, speech synthesis, and image generation via ASTROPIC SPECTRA Vision.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="tag-prestige">SPECTRA ENGINE ACTIVE</span>
        </div>
      </div>

      {/* Modality Selector Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--hairline-silk)', paddingBottom: '8px' }}>
        <button
          onClick={() => { setActiveTab('ocr'); setResult(null); }}
          className={`btn-standard ${activeTab === 'ocr' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Eye size={14} /> Document OCR & Vision
        </button>
        <button
          onClick={() => { setActiveTab('image_gen'); setResult(null); }}
          className={`btn-standard ${activeTab === 'image_gen' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Image size={14} /> Text-to-Image Generation
        </button>
        <button
          onClick={() => { setActiveTab('speech'); setResult(null); }}
          className={`btn-standard ${activeTab === 'speech' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Volume2 size={14} /> Speech Synthesis (TTS)
        </button>
        <button
          onClick={() => { setActiveTab('audio'); setResult(null); }}
          className={`btn-standard ${activeTab === 'audio' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ height: '32px', fontSize: '12.5px' }}
        >
          <Mic size={14} /> Audio Transcription
        </button>
      </div>

      {/* Modality Workspace Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Left Input Configuration */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {activeTab === 'ocr' && (
            <div className="astropic-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                Vision Perception & OCR Document Analysis
              </h4>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Upload technical blueprints, diagrams, or invoices to extract OCR layout bounding boxes and entity semantics.
              </p>

              <div style={{
                border: '2px dashed var(--hairline-silk-strong)',
                borderRadius: '8px',
                padding: '32px 20px',
                textAlign: 'center',
                backgroundColor: 'var(--canvas-card-subtle)',
                marginBottom: '16px',
                cursor: 'pointer'
              }}>
                <Upload size={28} color="var(--quantum-azure)" style={{ margin: '0 auto 8px auto' }} />
                <div style={{ fontWeight: 600, fontSize: '13px' }}>Click to select or drop document</div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Supported formats: PNG, JPEG, WebP, PDF (Max 10MB)
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px' }}>
                <span className="tag-developer">Selected:</span>
                <strong>{uploadedFile}</strong>
              </div>
            </div>
          )}

          {activeTab === 'image_gen' && (
            <div className="astropic-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                Text-to-Image Creative Synthesis
              </h4>
              <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Creative Prompt Directive
              </label>
              <textarea
                className="form-textarea"
                rows={4}
                style={{ marginTop: '6px' }}
                value={imagePrompt}
                onChange={e => setImagePrompt(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '12px', marginTop: '14px' }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Aspect Ratio</span>
                  <select className="form-select" style={{ marginTop: '2px', fontSize: '12px' }}>
                    <option>16:9 Widescreen</option>
                    <option>1:1 Square</option>
                    <option>4:3 Editorial</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Resolution Preset</span>
                  <select className="form-select" style={{ marginTop: '2px', fontSize: '12px' }}>
                    <option>1920x1080 (Ultra HD)</option>
                    <option>1024x1024 (Square)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'speech' && (
            <div className="astropic-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                Speech Synthesis (TTS) Engine
              </h4>
              <label style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Speech Script Text
              </label>
              <textarea
                className="form-textarea"
                rows={4}
                style={{ marginTop: '6px' }}
                value={speechText}
                onChange={e => setSpeechText(e.target.value)}
              />
              <div style={{ marginTop: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Voice Persona</span>
                <select className="form-select" style={{ marginTop: '4px', fontSize: '12px' }}>
                  <option>Astropic Executive Oxford (Neutral Clear)</option>
                  <option>Astropic Cambridge Scholar (Authoritative)</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="astropic-card" style={{ padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                Audio Transcription & Speaker Diarization
              </h4>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Transcribe spoken audio with millisecond timestamp markers and speaker recognition.
              </p>
              <div style={{
                border: '2px dashed var(--hairline-silk-strong)',
                borderRadius: '8px',
                padding: '28px 20px',
                textAlign: 'center',
                backgroundColor: 'var(--canvas-card-subtle)',
                marginBottom: '16px'
              }}>
                <Mic size={24} color="var(--crimson-prestige)" style={{ margin: '0 auto 8px auto' }} />
                <div style={{ fontWeight: 600, fontSize: '13px' }}>Select Audio Stream (WAV, MP3, FLAC)</div>
              </div>
            </div>
          )}

          <button onClick={handleProcess} disabled={loading} className="btn-standard btn-primary" style={{ height: '36px' }}>
            {loading ? <RotateCcw size={14} className="spin" /> : <Play size={14} />}
            <span>{loading ? 'Processing Multimodal Payload...' : 'Execute Multimodal Task'}</span>
          </button>
        </div>

        {/* Right Output Artifact Panel */}
        <div className="astropic-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--hairline-silk)',
            marginBottom: '14px'
          }}>
            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>Multimodal Result Artifact</h4>
            {result && (
              <span className="tag-developer">{result.durationMs}ms</span>
            )}
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {loading ? (
              <div style={{ textAlign: 'center', color: 'var(--quantum-azure)' }}>
                <RotateCcw size={20} className="spin" style={{ margin: '0 auto 8px auto' }} />
                <p>Executing multimodal perception via ASTROPIC SPECTRA...</p>
              </div>
            ) : result ? (
              <div style={{ width: '100%' }}>
                {activeTab === 'image_gen' && result.result?.imageSvg && (
                  <div
                    dangerouslySetInnerHTML={{ __html: result.result.imageSvg }}
                    style={{ borderRadius: '6px', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}
                  />
                )}

                {activeTab === 'ocr' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ fontSize: '12.5px', background: 'var(--canvas-card-subtle)', padding: '12px', borderRadius: '6px' }}>
                      <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--quantum-azure)' }}>
                        Extracted Optical Text:
                      </strong>
                      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{result.result.extractedText}</pre>
                    </div>

                    <div style={{ fontSize: '12px' }}>
                      <strong>Identified Entities:</strong>
                      <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                        {result.result.detectedEntities.map((e: any, i: number) => (
                          <span key={i} className="tag-developer">
                            {e.type}: {e.value} ({(e.confidence * 100).toFixed(1)}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {(activeTab === 'speech' || activeTab === 'audio') && (
                  <pre className="code-editor-box" style={{ fontSize: '12px' }}>
                    {JSON.stringify(result.result, null, 2)}
                  </pre>
                )}
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Sparkles size={28} color="var(--hairline-silk-strong)" style={{ margin: '0 auto 8px auto' }} />
                <p>Click "Execute Multimodal Task" to inspect output.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
