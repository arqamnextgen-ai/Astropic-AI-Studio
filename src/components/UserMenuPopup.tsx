import React, { useState } from 'react';
import { UserProfile } from '../types/auth';
import {
  Settings,
  Grid,
  FileText,
  Activity,
  MessageSquare,
  DollarSign,
  Shield,
  LogOut,
  ChevronRight,
  Sparkles,
  Rocket
} from 'lucide-react';

interface UserMenuPopupProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
  onNavigate: (view: string) => void;
}

export const UserMenuPopup: React.FC<UserMenuPopupProps> = ({
  user,
  isOpen,
  onClose,
  onSignOut,
  onNavigate
}) => {
  const [showOtherProducts, setShowOtherProducts] = useState(false);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1100,
          background: 'transparent'
        }}
      />

      {/* Main Menu Dropdown */}
      <div style={{
        position: 'absolute',
        top: '56px',
        right: '24px',
        width: '300px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid rgba(15, 23, 42, 0.12)',
        boxShadow: '0 12px 36px -6px rgba(15, 23, 42, 0.18)',
        zIndex: 1200,
        padding: '8px 0',
        fontSize: '13px',
        color: '#1e293b'
      }}>
        {/* User Card */}
        <div style={{ padding: '10px 16px 12px 16px', borderBottom: '1px solid var(--hairline-silk)' }}>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</div>
          <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{user.email}</div>
          <div style={{ marginTop: '4px' }}>
            <span className="tag-developer" style={{ fontSize: '10px', padding: '1px 6px' }}>
              {user.tier.toUpperCase()} TIER
            </span>
          </div>
        </div>

        {/* Menu Items matching Image 1 */}
        <div
          onClick={() => { onNavigate('settings'); onClose(); }}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <Settings size={16} color="#64748b" />
          <span>User settings</span>
        </div>

        {/* Other Products with flyout submenu */}
        <div
          onMouseEnter={() => setShowOtherProducts(true)}
          onMouseLeave={() => setShowOtherProducts(false)}
          style={{ position: 'relative' }}
        >
          <div
            style={{
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              background: showOtherProducts ? '#f8fafc' : 'transparent'
            }}
            className="user-menu-item"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Grid size={16} color="#64748b" />
              <span>Other products</span>
            </div>
            <ChevronRight size={14} color="#94a3b8" />
          </div>

          {/* Submenu matching Image 1 */}
          {showOtherProducts && (
            <div style={{
              position: 'absolute',
              top: 0,
              right: '298px',
              width: '260px',
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              boxShadow: '0 12px 36px -6px rgba(15, 23, 42, 0.18)',
              padding: '10px',
              zIndex: 1300
            }}>
              <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '8px', paddingLeft: '6px', fontWeight: 600 }}>
                Products and apps
              </div>

              <div
                onClick={() => { onNavigate('chatbot'); onClose(); }}
                style={{ padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', gap: '10px' }}
                className="user-menu-item"
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Sparkles size={16} color="#0284c7" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '12.5px' }}>AURIX Chat</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Chat with AURIX models</div>
                </div>
              </div>

              <div
                onClick={() => { onNavigate('agents'); onClose(); }}
                style={{ padding: '8px', borderRadius: '8px', cursor: 'pointer', display: 'flex', gap: '10px', marginTop: '4px' }}
                className="user-menu-item"
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Rocket size={16} color="#8b0000" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '12.5px' }}>AURIX Antigravity</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Agentic development platform</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ height: '1px', background: 'var(--hairline-silk)', margin: '4px 0' }} />

        <div
          onClick={() => { onNavigate('developer-portal'); onClose(); }}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <FileText size={16} color="#64748b" />
          <span>Your account ToS: Unpaid services</span>
        </div>

        <div
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity size={16} color="#64748b" />
            <span>View AI Studio and AURIX status</span>
          </div>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
        </div>

        <div
          onClick={() => alert('Feedback modal: Thank you for your feedback on ASTROPIC AI STUDIO!')}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <MessageSquare size={16} color="#64748b" />
          <span>Send feedback</span>
        </div>

        <div
          onClick={() => { onNavigate('pricing'); onClose(); }}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <DollarSign size={16} color="#8b0000" />
          <span style={{ fontWeight: 600, color: '#8b0000' }}>Subscription & Pricing Plans</span>
        </div>

        <div
          onClick={() => { onNavigate('documentation'); onClose(); }}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <FileText size={16} color="#64748b" />
          <span>Terms of service</span>
        </div>

        <div
          onClick={() => { onNavigate('documentation'); onClose(); }}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          className="user-menu-item"
        >
          <Shield size={16} color="#64748b" />
          <span>Privacy policy</span>
        </div>

        <div style={{ height: '1px', background: 'var(--hairline-silk)', margin: '4px 0' }} />

        {/* Sign Out Button */}
        <div
          onClick={onSignOut}
          style={{
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            color: 'var(--error)'
          }}
          className="user-menu-item"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </div>
      </div>
    </>
  );
};
