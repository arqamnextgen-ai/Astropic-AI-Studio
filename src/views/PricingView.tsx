import React, { useState, useEffect } from 'react';
import {
  PlanConfig,
  FeatureComparisonRow,
  SubscriptionState,
  InvoiceRecord,
  PlanId,
  FeatureStatus
} from '../types';
import {
  fetchPlans,
  fetchActiveSubscription,
  checkoutPlan,
  cancelSubscription,
  submitStudentVerification,
  submitEnquiry,
  fetchInvoices
} from '../services/api';
import {
  Check,
  X,
  Sparkles,
  Shield,
  Zap,
  CreditCard,
  Building,
  GraduationCap,
  Code2,
  FileText,
  AlertCircle,
  HelpCircle,
  Clock,
  ArrowRight,
  Download,
  Info,
  CheckCircle2
} from 'lucide-react';

interface PricingViewProps {
  isLandingPage?: boolean;
}

const INR_PRICES: Record<string, { monthly: number; annual_per_month: number }> = {
  free: { monthly: 0, annual_per_month: 0 },
  plus: { monthly: 1599, annual_per_month: 1279 },
  pro: { monthly: 4199, annual_per_month: 3359 },
  ultra: { monthly: 8499, annual_per_month: 6799 },
  ultra_pro: { monthly: 16999, annual_per_month: 13599 },
  developer: { monthly: 2499, annual_per_month: 1999 },
  student: { monthly: 799, annual_per_month: 599 },
  education: { monthly: 9999, annual_per_month: 7999 },
  enterprise: { monthly: 41999, annual_per_month: 33599 }
};

export const PricingView: React.FC<PricingViewProps> = ({ isLandingPage = false }) => {
  const [plans, setPlans] = useState<PlanConfig[]>([]);
  const [featureComparison, setFeatureComparison] = useState<FeatureComparisonRow[]>([]);
  const [subscription, setSubscription] = useState<SubscriptionState | null>(null);
  const [activePlanConfig, setActivePlanConfig] = useState<PlanConfig | null>(null);
  const [remainingQuotas, setRemainingQuotas] = useState<any>(null);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);

  const [currency, setCurrency] = useState<'USD' | 'INR'>(isLandingPage ? 'INR' : 'USD');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [activeTab, setActiveTab] = useState<'all' | 'individual' | 'developer' | 'institutional'>('all');
  const [loading, setLoading] = useState(true);

  // Modals state
  const [checkoutModalPlan, setCheckoutModalPlan] = useState<PlanConfig | null>(null);
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [educationModalOpen, setEducationModalOpen] = useState(false);
  const [invoicesModalOpen, setInvoicesModalOpen] = useState(false);

  // Form states
  const [checkoutForm, setCheckoutForm] = useState({
    name: 'Alex Mercer',
    cardNumber: '4242 4242 4242 4242',
    exp: '12/28',
    cvc: '123'
  });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutSuccessMessage, setCheckoutSuccessMessage] = useState<string | null>(null);

  const [studentForm, setStudentForm] = useState({
    student_name: '',
    academic_email: '',
    institution: '',
    graduation_year: '2027'
  });
  const [studentLoading, setStudentLoading] = useState(false);
  const [studentMsg, setStudentMsg] = useState<{ success: boolean; text: string } | null>(null);

  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    seats: 25,
    message: ''
  });
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquiryMsg, setEnquiryMsg] = useState<string | null>(null);

  useEffect(() => {
    loadPricingData();
  }, []);

  const loadPricingData = async () => {
    setLoading(true);
    try {
      const [plansData, subData, invoicesData] = await Promise.all([
        fetchPlans(),
        fetchActiveSubscription(),
        fetchInvoices()
      ]);
      setPlans(plansData.plans || []);
      setFeatureComparison(plansData.feature_comparison || []);
      setSubscription(subData.subscription || null);
      setActivePlanConfig(subData.plan || null);
      setRemainingQuotas(subData.remaining_quotas || null);
      setInvoices(invoicesData.invoices || []);
    } catch (e) {
      console.error('Failed to load pricing details:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutModalPlan) return;
    setCheckoutLoading(true);
    setCheckoutError(null);
    try {
      const resp = await checkoutPlan({
        plan_id: checkoutModalPlan.plan_id,
        billing_cycle: billingCycle,
        payment_method: checkoutModalPlan.price_monthly > 0 ? {
          card_number: checkoutForm.cardNumber,
          exp: checkoutForm.exp,
          cvc: checkoutForm.cvc,
          name: checkoutForm.name,
          brand: 'Visa'
        } : undefined
      });

      setCheckoutSuccessMessage(resp.message);
      await loadPricingData();
      setTimeout(() => {
        setCheckoutModalPlan(null);
        setCheckoutSuccessMessage(null);
      }, 1800);
    } catch (err: any) {
      setCheckoutError(err.message || 'Payment authorization failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleStudentVerificationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentLoading(true);
    setStudentMsg(null);
    try {
      const res = await submitStudentVerification(studentForm);
      setStudentMsg({ success: true, text: res.message });
      await loadPricingData();
      setTimeout(() => {
        setStudentModalOpen(false);
        // Automatically open checkout for Student plan
        const studentPlan = plans.find(p => p.plan_id === 'student');
        if (studentPlan) setCheckoutModalPlan(studentPlan);
      }, 1500);
    } catch (err: any) {
      setStudentMsg({ success: false, text: err.message });
    } finally {
      setStudentLoading(false);
    }
  };

  const handleEnquirySubmit = async (type: 'enterprise' | 'education', e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryLoading(true);
    setEnquiryMsg(null);
    try {
      const res = await submitEnquiry({
        type,
        name: enquiryForm.name,
        email: enquiryForm.email,
        organization: enquiryForm.organization,
        role: enquiryForm.role,
        estimated_seats: enquiryForm.seats,
        message: enquiryForm.message
      });
      setEnquiryMsg(res.message);
      setTimeout(() => {
        if (type === 'enterprise') setEnterpriseModalOpen(false);
        if (type === 'education') setEducationModalOpen(false);
        setEnquiryMsg(null);
        setEnquiryForm({ name: '', email: '', organization: '', role: '', seats: 25, message: '' });
      }, 2000);
    } catch (err: any) {
      setEnquiryMsg(`Error: ${err.message}`);
    } finally {
      setEnquiryLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!confirm('Are you sure you want to cancel your paid plan? You will retain access until the end of your billing cycle.')) return;
    try {
      await cancelSubscription(false);
      await loadPricingData();
      alert('Your subscription will cancel at the end of the current billing cycle.');
    } catch (err: any) {
      alert(`Error cancelling subscription: ${err.message}`);
    }
  };

  const filteredPlans = plans.filter(p => {
    if (activeTab === 'all') return true;
    if (activeTab === 'individual') return ['free', 'plus', 'pro', 'ultra', 'ultra_pro'].includes(p.plan_id);
    if (activeTab === 'developer') return p.plan_id === 'developer';
    if (activeTab === 'institutional') return ['student', 'education', 'enterprise'].includes(p.plan_id);
    return true;
  });

  const getStatusBadge = (status: FeatureStatus) => {
    switch (status) {
      case 'Included':
        return <span style={{ color: '#047857', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>Included</span>;
      case 'Limited':
        return <span style={{ color: '#b45309', background: 'rgba(245, 158, 11, 0.12)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>Limited</span>;
      case 'Available as Add-on':
        return <span style={{ color: '#0284c7', background: 'rgba(2, 132, 199, 0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>Available as Add-on</span>;
      case 'Contact Sales':
        return <span style={{ color: '#8b0000', background: 'rgba(139, 0, 0, 0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 600 }}>Contact Sales</span>;
      case 'Not Included':
      default:
        return <span style={{ color: '#94a3b8', fontSize: '12px' }}>—</span>;
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 20px 80px 20px', color: '#0f172a' }}>
      {/* Editorial Luxury Header matching ASTROPIC brand */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span className="tag-prestige">SUBSCRIPTION SYSTEM</span>
          <span style={{ color: '#94a3b8' }}>•</span>
          <span className="tag-developer">INDEPENDENT STUDIO BILLING</span>
        </div>

        <h1 style={{
          fontFamily: "'Bodoni Moda', serif",
          fontSize: '44px',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          margin: '0 0 14px 0',
          color: '#0f172a'
        }}>
          Build Beyond Prompts.
        </h1>

        <p style={{
          fontFamily: "'Tenor Sans', sans-serif",
          fontSize: '17px',
          color: '#475569',
          maxWidth: '680px',
          margin: '0 auto 28px auto',
          lineHeight: 1.55
        }}>
          Choose the workspace that matches your creativity, development needs, and AI ambitions.
        </p>

        {/* Currency & Billing Period Selectors */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          {/* Currency Selector (USD vs INR) */}
          <div style={{ display: 'inline-flex', alignItems: 'center', background: '#f1f5f9', padding: '3px', borderRadius: '24px', border: '1px solid #cbd5e1' }}>
            <button
              onClick={() => setCurrency('USD')}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: 'none',
                background: currency === 'USD' ? '#0f172a' : 'transparent',
                color: currency === 'USD' ? '#ffffff' : '#64748b',
                fontWeight: 600,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              USD ($)
            </button>
            <button
              onClick={() => setCurrency('INR')}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: 'none',
                background: currency === 'INR' ? '#8b0000' : 'transparent',
                color: currency === 'INR' ? '#ffffff' : '#64748b',
                fontWeight: 600,
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>INR (₹)</span>
              <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.25)', padding: '1px 5px', borderRadius: '8px' }}>INDIA</span>
            </button>
          </div>

          {/* India Regional Badge */}
          {currency === 'INR' && (
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(139, 0, 0, 0.08)',
              color: '#8b0000',
              padding: '4px 12px',
              borderRadius: '16px',
              fontSize: '12px',
              fontWeight: 600
            }}>
              <span>🇮🇳 Indian Regional Pricing Enabled</span>
              <span style={{ color: '#94a3b8' }}>•</span>
              <span style={{ color: '#475569', fontWeight: 400 }}>All categories displayed in Indian Rupees (₹)</span>
            </div>
          )}

          {/* Monthly vs Annual Toggle */}
          <div style={{ display: 'inline-flex', alignItems: 'center', background: '#f1f5f9', padding: '4px', borderRadius: '30px', border: '1px solid #e2e8f0' }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '8px 20px',
                borderRadius: '24px',
                border: 'none',
                background: billingCycle === 'monthly' ? '#ffffff' : 'transparent',
                color: billingCycle === 'monthly' ? '#0f172a' : '#64748b',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: billingCycle === 'monthly' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.15s ease'
              }}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              style={{
                padding: '8px 20px',
                borderRadius: '24px',
                border: 'none',
                background: billingCycle === 'annual' ? '#ffffff' : 'transparent',
                color: billingCycle === 'annual' ? '#8b0000' : '#64748b',
                fontWeight: 600,
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: billingCycle === 'annual' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s ease'
              }}
            >
              <span>Annual Billing</span>
              <span style={{
                background: '#8b0000',
                color: '#ffffff',
                fontSize: '10px',
                padding: '1px 7px',
                borderRadius: '10px',
                fontWeight: 700
              }}>
                SAVE 20%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Account-Specific Active Subscription Status Card */}
      {subscription && (
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          padding: '20px 24px',
          marginBottom: '36px',
          boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)'
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '16px', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #8b0000 0%, #0284c7 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '16px'
              }}>
                A
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '13px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Subscription</span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '12px',
                    background: subscription.status === 'active' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                    color: subscription.status === 'active' ? '#047857' : '#b91c1c'
                  }}>
                    {subscription.status.toUpperCase()}
                  </span>
                  {subscription.cancel_at_period_end && (
                    <span style={{ fontSize: '11px', background: '#fef3c7', color: '#92400e', padding: '2px 8px', borderRadius: '12px' }}>
                      Cancels at period end
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a' }}>
                  ASTROPIC STUDIO {subscription.plan_name}
                  <span style={{ fontSize: '13px', fontWeight: 400, color: '#64748b', marginLeft: '8px' }}>
                    ({subscription.billing_cycle} cycle • Renews {new Date(subscription.current_period_end).toLocaleDateString()})
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => setInvoicesModalOpen(true)}
                className="btn-standard btn-secondary"
                style={{ height: '36px', fontSize: '13px', gap: '6px' }}
              >
                <FileText size={14} />
                <span>Invoices ({invoices.length})</span>
              </button>
              {subscription.plan_id !== 'free' && !subscription.cancel_at_period_end && (
                <button
                  onClick={handleCancelSubscription}
                  style={{
                    height: '36px',
                    padding: '0 14px',
                    border: '1px solid #fee2e2',
                    background: '#fff5f5',
                    color: '#b91c1c',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel Plan
                </button>
              )}
            </div>
          </div>

          {/* Usage Meters Breakdown */}
          {remainingQuotas && subscription.usage_meters && (
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Configured Quotas & Usage Metering
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Monthly Tokens</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '2px 0' }}>
                    {subscription.usage_meters.monthly_tokens_used.toLocaleString()} / {activePlanConfig?.usage_limits.monthly_tokens.toLocaleString() || '1M'}
                  </div>
                  <div style={{ fontSize: '11px', color: '#047857' }}>
                    {remainingQuotas.tokens_remaining.toLocaleString()} remaining
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Requests Today</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '2px 0' }}>
                    {subscription.usage_meters.daily_requests_used} / {activePlanConfig?.usage_limits.daily_requests_limit || 100}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    Resets daily at 00:00 UTC
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Image Generations</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '2px 0' }}>
                    {subscription.usage_meters.image_generations_used} / {activePlanConfig?.generation_limits.image_generations_monthly || 10}
                  </div>
                  <div style={{ fontSize: '11px', color: '#047857' }}>
                    {remainingQuotas.images_remaining} generations left
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>Agent DAG Executions</div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '2px 0' }}>
                    {subscription.usage_meters.agent_executions_used} / {activePlanConfig?.agent_limits.workflow_executions_monthly || 5}
                  </div>
                  <div style={{ fontSize: '11px', color: '#047857' }}>
                    {remainingQuotas.agent_executions_remaining} runs left
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '28px', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
        {[
          { key: 'all', label: 'All Plans (9)' },
          { key: 'individual', label: 'Individual & Creators (5)' },
          { key: 'developer', label: 'Developer (1)' },
          { key: 'institutional', label: 'Academic & Enterprise (3)' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === tab.key ? '#0f172a' : 'transparent',
              color: activeTab === tab.key ? '#ffffff' : '#64748b',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid of Plans */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '64px'
      }}>
        {filteredPlans.map(plan => {
          const isCurrentPlan = subscription?.plan_id === plan.plan_id;
          const price = billingCycle === 'annual' ? plan.price_annual_per_month : plan.price_monthly;
          const isContract = plan.billing_period === 'custom';

          return (
            <div
              key={plan.plan_id}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: isCurrentPlan
                  ? '2px solid #8b0000'
                  : plan.badge ? '1px solid #0284c7' : '1px solid #e2e8f0',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                boxShadow: isCurrentPlan
                  ? '0 8px 24px rgba(139, 0, 0, 0.08)'
                  : '0 2px 6px rgba(0,0,0,0.03)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease'
              }}
            >
              {/* Badges */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  color: isCurrentPlan ? '#8b0000' : '#475569'
                }}>
                  {plan.plan_name}
                </span>

                {isCurrentPlan ? (
                  <span style={{ background: '#8b0000', color: '#ffffff', fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '12px' }}>
                    CURRENT PLAN
                  </span>
                ) : plan.badge ? (
                  <span style={{ background: 'rgba(2, 132, 199, 0.1)', color: '#0284c7', fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '12px' }}>
                    {plan.badge}
                  </span>
                ) : null}
              </div>

              {/* Positioning tagline */}
              <div style={{ fontSize: '13px', color: '#64748b', minHeight: '36px', marginBottom: '16px', lineHeight: 1.4 }}>
                {plan.positioning}
              </div>

              {/* Price display */}
              <div style={{ marginBottom: '18px' }}>
                {(() => {
                  const inrObj = INR_PRICES[plan.plan_id] || { monthly: 0, annual_per_month: 0 };
                  const inrVal = billingCycle === 'annual' ? inrObj.annual_per_month : inrObj.monthly;
                  const inrAnnualTotal = inrObj.annual_per_month * 12;

                  if (isContract) {
                    return (
                      <div>
                        <span style={{ fontSize: '28px', fontWeight: 700, color: '#0f172a' }}>
                          {currency === 'INR' ? `₹${inrVal.toLocaleString('en-IN')}` : `$${price}`}
                        </span>
                        <span style={{ fontSize: '13px', color: '#64748b' }}> /mo (configurable draft)</span>
                        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                          {currency === 'INR' ? `Custom institutional PO (approx. $${price} USD)` : 'Custom institutional invoice'}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div>
                      <span style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a' }}>
                        {currency === 'INR' ? `₹${inrVal.toLocaleString('en-IN')}` : `$${price}`}
                      </span>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>
                        {plan.price_monthly === 0 ? ' / forever' : ' / month'}
                      </span>
                      {billingCycle === 'annual' && plan.price_monthly > 0 && (
                        <div style={{ fontSize: '11px', color: '#047857', marginTop: '2px' }}>
                          {currency === 'INR'
                            ? `Billed annually (₹${inrAnnualTotal.toLocaleString('en-IN')}/year • approx. $${price * 12} USD)`
                            : `Billed annually ($${price * 12}/year)`}
                        </div>
                      )}
                      {currency === 'INR' && plan.price_monthly > 0 && billingCycle === 'monthly' && (
                        <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                          Approx. ${price} USD / month
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* CTA Action Button */}
              <div style={{ marginBottom: '24px' }}>
                {plan.cta_action === 'checkout' && (
                  <button
                    onClick={() => {
                      if (isCurrentPlan) {
                        alert('You are currently on this plan.');
                        return;
                      }
                      setCheckoutModalPlan(plan);
                    }}
                    className={`btn-standard ${isCurrentPlan ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ width: '100%', height: '40px', fontSize: '13.5px' }}
                  >
                    {isCurrentPlan ? 'Active Plan' : plan.cta_text}
                  </button>
                )}

                {plan.cta_action === 'student_verify' && (
                  <button
                    onClick={() => {
                      if (subscription?.student_verification?.verified) {
                        setCheckoutModalPlan(plan);
                      } else {
                        setStudentModalOpen(true);
                      }
                    }}
                    className="btn-standard btn-primary"
                    style={{ width: '100%', height: '40px', fontSize: '13.5px', background: '#0284c7' }}
                  >
                    <GraduationCap size={15} />
                    <span>{subscription?.student_verification?.verified ? 'Subscribe $9/mo' : plan.cta_text}</span>
                  </button>
                )}

                {plan.cta_action === 'enterprise_enquiry' && (
                  <button
                    onClick={() => setEnterpriseModalOpen(true)}
                    className="btn-standard btn-secondary"
                    style={{ width: '100%', height: '40px', fontSize: '13.5px' }}
                  >
                    <Building size={15} />
                    <span>{plan.cta_text}</span>
                  </button>
                )}

                {plan.cta_action === 'education_enquiry' && (
                  <button
                    onClick={() => setEducationModalOpen(true)}
                    className="btn-standard btn-secondary"
                    style={{ width: '100%', height: '40px', fontSize: '13.5px' }}
                  >
                    <GraduationCap size={15} />
                    <span>{plan.cta_text}</span>
                  </button>
                )}
              </div>

              {/* Key highlighted features */}
              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px', flex: 1 }}>
                <div style={{ fontSize: '11.5px', fontWeight: 600, color: '#475569', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Includes:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {plan.highlighted_features.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12.5px', color: '#334155', lineHeight: 1.4 }}>
                      <Check size={14} color="#047857" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage Quotas Summary */}
              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f8fafc', fontSize: '11px', color: '#64748b' }}>
                <div>Tokens: <strong>{(plan.usage_limits.monthly_tokens / 1_000_000).toFixed(0)}M/mo</strong> • Concurrency: <strong>{plan.usage_limits.concurrency_limit}x</strong></div>
                <div>Storage: <strong>{(plan.storage_limits.storage_mb / 1000).toFixed(1)} GB</strong> • Support: <strong>{plan.support_level}</strong></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comprehensive Feature Comparison Matrix */}
      <div style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        padding: '32px',
        marginBottom: '64px',
        overflowX: 'auto',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <div className="tag-prestige">DEEP MATRIX</div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '28px', margin: '8px 0 6px 0' }}>
            Studio Feature Comparison
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
            Compare full capabilities across all nine ASTROPIC AI STUDIO plans. Cells reflect active backend entitlement enforcement.
          </p>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left', minWidth: '980px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
              <th style={{ padding: '12px 14px', width: '220px', color: '#0f172a', fontWeight: 600 }}>Capability</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Free</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Plus</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Pro</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Ultra</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Ultra Pro</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Developer</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Student</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Education</th>
              <th style={{ padding: '12px 8px', textAlign: 'center', color: '#0f172a' }}>Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {featureComparison.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9', background: idx % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{row.feature}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{row.description}</div>
                </td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.free)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.plus)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.pro)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.ultra)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.ultra_pro)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.developer)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.student)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.education)}</td>
                <td style={{ padding: '12px 8px', textAlign: 'center' }}>{getStatusBadge(row.statuses.enterprise)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Frequently Asked Questions */}
      <div style={{ maxWidth: '860px', margin: '0 auto 60px auto' }}>
        <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '26px', textAlign: 'center', marginBottom: '24px' }}>
          Frequently Asked Questions
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '18px 20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 600, fontSize: '15px', color: '#0f172a', marginBottom: '6px' }}>
              How does the Studio subscription differ from the ASTROPIC API Platform?
            </div>
            <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.55 }}>
              ASTROPIC AI STUDIO is an independent interactive workspace designed for prototyping, visual agent orchestration, prompt experimentation, and application testing. Its subscription covers web UI seats, hosted execution sandboxes, and bundled Studio compute envelopes. External programmatic high-volume API consumption through our Developer Portal gateway remains independently metered and billed.
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '18px 20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 600, fontSize: '15px', color: '#0f172a', marginBottom: '6px' }}>
              How do quotas and usage meters reset?
            </div>
            <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.55 }}>
              Daily request limits reset every 24 hours at 00:00 UTC. Monthly token envelopes, image generations, and workflow execution credits reset at the start of your monthly or annual billing cycle anchor date.
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '18px 20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 600, fontSize: '15px', color: '#0f172a', marginBottom: '6px' }}>
              What is required for the Student vs. Education plan?
            </div>
            <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.55 }}>
              The <strong>Student</strong> plan ($9/mo) is designed for individual accredited learners and requires academic email (.edu) verification. The <strong>Education</strong> plan is tailored for university departments, schools, and research laboratories requiring centralized purchasing, faculty seats, and shared lab workspaces.
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '12px', padding: '18px 20px', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 600, fontSize: '15px', color: '#0f172a', marginBottom: '6px' }}>
              Are failed generations charged against my allowance?
            </div>
            <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: 1.55 }}>
              No. Our billing engine only debits quotas for verified, successful model outputs and code sandbox executions. If an upstream provider returns an error or a timeout occurs, your tokens and generation credits are not debited.
            </div>
          </div>
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {checkoutModalPlan && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '520px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="tag-prestige">SECURE CHECKOUT</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                  Subscribe to ASTROPIC STUDIO {checkoutModalPlan.plan_name}
                </h3>
              </div>
              <button
                onClick={() => setCheckoutModalPlan(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #f1f5f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#64748b', fontSize: '13px' }}>Plan</span>
                <strong style={{ fontSize: '13px' }}>{checkoutModalPlan.plan_name}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#64748b', fontSize: '13px' }}>Billing Cycle</span>
                <strong style={{ fontSize: '13px', textTransform: 'capitalize' }}>{billingCycle}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>Total Due Today</span>
                <strong style={{ fontSize: '18px', color: '#8b0000' }}>
                  ${billingCycle === 'annual' ? checkoutModalPlan.price_annual_per_month * 12 : checkoutModalPlan.price_monthly} USD
                </strong>
              </div>
            </div>

            {checkoutError && (
              <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', padding: '10px 14px', borderRadius: '8px', color: '#b91c1c', fontSize: '13px', marginBottom: '16px' }}>
                {checkoutError}
              </div>
            )}

            {checkoutSuccessMessage && (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '10px 14px', borderRadius: '8px', color: '#047857', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={16} />
                <span>{checkoutSuccessMessage}</span>
              </div>
            )}

            <form onSubmit={handleCheckoutSubmit}>
              {checkoutModalPlan.price_monthly > 0 && (
                <>
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={checkoutForm.name}
                      onChange={e => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                    />
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                      Card Number (Simulated Test Card)
                    </label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        required
                        value={checkoutForm.cardNumber}
                        onChange={e => setCheckoutForm({ ...checkoutForm, cardNumber: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px 9px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                      <CreditCard size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                        Expiration
                      </label>
                      <input
                        type="text"
                        required
                        value={checkoutForm.exp}
                        onChange={e => setCheckoutForm({ ...checkoutForm, exp: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                        CVC
                      </label>
                      <input
                        type="text"
                        required
                        value={checkoutForm.cvc}
                        onChange={e => setCheckoutForm({ ...checkoutForm, cvc: e.target.value })}
                        style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                  </div>
                </>
              )}

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setCheckoutModalPlan(null)}
                  className="btn-standard btn-secondary"
                  style={{ flex: 1, height: '40px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={checkoutLoading}
                  className="btn-standard btn-primary"
                  style={{ flex: 2, height: '40px' }}
                >
                  {checkoutLoading ? 'Verifying & Activating...' : `Confirm & Activate Plan`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT VERIFICATION MODAL */}
      {studentModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '480px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="tag-prestige">ACADEMIC VERIFICATION</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                  Student Eligibility Check
                </h3>
              </div>
              <button
                onClick={() => setStudentModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '18px', lineHeight: 1.4 }}>
              Unlock the discounted <strong>$9/month ASTROPIC STUDIO STUDENT</strong> plan. Must provide an accredited .edu or campus email address.
            </p>

            {studentMsg && (
              <div style={{
                background: studentMsg.success ? '#ecfdf5' : '#fee2e2',
                border: `1px solid ${studentMsg.success ? '#a7f3d0' : '#fca5a5'}`,
                padding: '10px 14px',
                borderRadius: '8px',
                color: studentMsg.success ? '#047857' : '#b91c1c',
                fontSize: '13px',
                marginBottom: '16px'
              }}>
                {studentMsg.text}
              </div>
            )}

            <form onSubmit={handleStudentVerificationSubmit}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Full Legal Student Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Chen"
                  value={studentForm.student_name}
                  onChange={e => setStudentForm({ ...studentForm, student_name: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Official Academic Email (.edu / .ac.uk / etc.)
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@university.edu"
                  value={studentForm.academic_email}
                  onChange={e => setStudentForm({ ...studentForm, academic_email: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    University / College
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Stanford University"
                    value={studentForm.institution}
                    onChange={e => setStudentForm({ ...studentForm, institution: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Grad Year
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.graduation_year}
                    onChange={e => setStudentForm({ ...studentForm, graduation_year: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setStudentModalOpen(false)}
                  className="btn-standard btn-secondary"
                  style={{ flex: 1, height: '40px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={studentLoading}
                  className="btn-standard btn-primary"
                  style={{ flex: 2, height: '40px', background: '#0284c7' }}
                >
                  {studentLoading ? 'Validating Credentials...' : 'Verify Academic Status'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ENTERPRISE ENQUIRY MODAL */}
      {enterpriseModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '520px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="tag-prestige">ENTERPRISE GOVERNANCE</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                  Contact Enterprise Sales
                </h3>
              </div>
              <button
                onClick={() => setEnterpriseModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={20} />
              </button>
            </div>

            {enquiryMsg && (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '10px 14px', borderRadius: '8px', color: '#047857', fontSize: '13px', marginBottom: '16px' }}>
                {enquiryMsg}
              </div>
            )}

            <form onSubmit={e => handleEnquirySubmit('enterprise', e)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Contact Name
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.name}
                    onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={enquiryForm.email}
                    onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.organization}
                    onChange={e => setEnquiryForm({ ...enquiryForm, organization: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Target Seats
                  </label>
                  <input
                    type="number"
                    min="5"
                    value={enquiryForm.seats}
                    onChange={e => setEnquiryForm({ ...enquiryForm, seats: Number(e.target.value) })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Workload Requirements & Governance Focus
                </label>
                <textarea
                  rows={3}
                  value={enquiryForm.message}
                  onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                  placeholder="e.g. SSO requirements, dedicated quota envelope, custom SLAs, audit compliance..."
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setEnterpriseModalOpen(false)}
                  className="btn-standard btn-secondary"
                  style={{ flex: 1, height: '40px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={enquiryLoading}
                  className="btn-standard btn-primary"
                  style={{ flex: 2, height: '40px' }}
                >
                  {enquiryLoading ? 'Submitting Enquiry...' : 'Submit Enterprise Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDUCATION ENQUIRY MODAL */}
      {educationModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '520px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="tag-prestige">ACADEMIC INSTITUTIONS</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                  Explore Education Onboarding
                </h3>
              </div>
              <button
                onClick={() => setEducationModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={20} />
              </button>
            </div>

            {enquiryMsg && (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '10px 14px', borderRadius: '8px', color: '#047857', fontSize: '13px', marginBottom: '16px' }}>
                {enquiryMsg}
              </div>
            )}

            <form onSubmit={e => handleEnquirySubmit('education', e)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Faculty / Dean Name
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.name}
                    onChange={e => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Campus Email
                  </label>
                  <input
                    type="email"
                    required
                    value={enquiryForm.email}
                    onChange={e => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Institution / University
                  </label>
                  <input
                    type="text"
                    required
                    value={enquiryForm.organization}
                    onChange={e => setEnquiryForm({ ...enquiryForm, organization: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Estimated Students
                  </label>
                  <input
                    type="number"
                    min="10"
                    value={enquiryForm.seats}
                    onChange={e => setEnquiryForm({ ...enquiryForm, seats: Number(e.target.value) })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Coursework / Research Focus
                </label>
                <textarea
                  rows={3}
                  value={enquiryForm.message}
                  onChange={e => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                  placeholder="e.g. AI systems laboratory, NLP semester course, institutional PO billing..."
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setEducationModalOpen(false)}
                  className="btn-standard btn-secondary"
                  style={{ flex: 1, height: '40px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={enquiryLoading}
                  className="btn-standard btn-primary"
                  style={{ flex: 2, height: '40px' }}
                >
                  {enquiryLoading ? 'Submitting...' : 'Register Academic Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INVOICES MODAL */}
      {invoicesModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '640px',
            width: '100%',
            padding: '28px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid #e2e8f0',
            maxHeight: '80vh',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <span className="tag-prestige">BILLING HISTORY</span>
                <h3 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                  Invoices & Payment Receipts
                </h3>
              </div>
              <button
                onClick={() => setInvoicesModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ overflowY: 'auto', flex: 1 }}>
              {invoices.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '36px 0', color: '#64748b' }}>
                  No invoices recorded yet.
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
                      <th style={{ padding: '8px 10px', textAlign: 'left' }}>Invoice #</th>
                      <th style={{ padding: '8px 10px', textAlign: 'left' }}>Date</th>
                      <th style={{ padding: '8px 10px', textAlign: 'left' }}>Plan</th>
                      <th style={{ padding: '8px 10px', textAlign: 'right' }}>Amount</th>
                      <th style={{ padding: '8px 10px', textAlign: 'center' }}>Receipt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map(inv => (
                      <tr key={inv.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '10px', fontWeight: 600 }}>{inv.invoice_number}</td>
                        <td style={{ padding: '10px', color: '#64748b' }}>{new Date(inv.date).toLocaleDateString()}</td>
                        <td style={{ padding: '10px' }}>{inv.plan_name} ({inv.billing_cycle})</td>
                        <td style={{ padding: '10px', textAlign: 'right', fontWeight: 600 }}>${inv.amount_paid.toFixed(2)}</td>
                        <td style={{ padding: '10px', textAlign: 'center' }}>
                          <a
                            href={inv.pdf_download_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              color: '#0284c7',
                              textDecoration: 'none',
                              fontSize: '12px',
                              fontWeight: 600
                            }}
                          >
                            <Download size={13} />
                            <span>Download</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setInvoicesModalOpen(false)}
                className="btn-standard btn-secondary"
                style={{ height: '36px', padding: '0 18px' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
