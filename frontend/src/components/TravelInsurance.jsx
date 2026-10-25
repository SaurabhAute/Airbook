import { useState } from 'react';
import { createPortal } from 'react-dom';
import './TravelInsurance.css';

// ─── Insurance Plans Data ────────────────────────────────────────
const INSURANCE_PLANS = {
  domestic: [
    {
      id: 'basic-domestic',
      tier: 'basic',
      name: 'Basic',
      icon: '🛡️',
      subtitle: 'Essential protection',
      premium: 8,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$10,000' },
        { label: 'Medical Evacuation', amount: '$5,000' },
        { label: 'Flight Delay (after 6 hrs)', amount: '$100' },
        { label: 'Trip Cancellation', amount: '$500' },
        { label: 'Lost / Delayed Baggage', amount: '$300' },
        { label: 'Personal Accident / AD&D', amount: '$15,000' },
        { label: 'Missed Connection', amount: '$150' },
        { label: 'Passport Loss', amount: '—' },
        { label: 'Personal Liability', amount: '$5,000' },
      ],
    },
    {
      id: 'standard-domestic',
      tier: 'standard',
      name: 'Standard',
      icon: '🔰',
      subtitle: 'Recommended coverage',
      premium: 18,
      popular: true,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$25,000' },
        { label: 'Medical Evacuation', amount: '$15,000' },
        { label: 'Flight Delay (after 4 hrs)', amount: '$250' },
        { label: 'Trip Cancellation', amount: '$1,500' },
        { label: 'Lost / Delayed Baggage', amount: '$750' },
        { label: 'Personal Accident / AD&D', amount: '$50,000' },
        { label: 'Missed Connection', amount: '$400' },
        { label: 'Passport Loss', amount: '—' },
        { label: 'Personal Liability', amount: '$15,000' },
      ],
    },
    {
      id: 'premium-domestic',
      tier: 'premium',
      name: 'Premium',
      icon: '👑',
      subtitle: 'Maximum peace of mind',
      premium: 35,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$75,000' },
        { label: 'Medical Evacuation', amount: '$50,000' },
        { label: 'Flight Delay (after 3 hrs)', amount: '$500' },
        { label: 'Trip Cancellation', amount: '$5,000' },
        { label: 'Lost / Delayed Baggage', amount: '$2,000' },
        { label: 'Personal Accident / AD&D', amount: '$150,000' },
        { label: 'Missed Connection', amount: '$1,000' },
        { label: 'Passport Loss', amount: '$200' },
        { label: 'Personal Liability', amount: '$50,000' },
      ],
    },
  ],
  international: [
    {
      id: 'basic-intl',
      tier: 'basic',
      name: 'Basic',
      icon: '🛡️',
      subtitle: 'Essential protection',
      premium: 22,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$50,000' },
        { label: 'Medical Evacuation & Repatriation', amount: '$25,000' },
        { label: 'Flight Delay (after 6 hrs)', amount: '$200' },
        { label: 'Trip Cancellation', amount: '$1,000' },
        { label: 'Lost / Delayed Baggage', amount: '$500' },
        { label: 'Personal Accident / AD&D', amount: '$25,000' },
        { label: 'Missed Connection', amount: '$300' },
        { label: 'Passport Loss & Replacement', amount: '$200' },
        { label: 'Personal Liability', amount: '$25,000' },
      ],
    },
    {
      id: 'standard-intl',
      tier: 'standard',
      name: 'Standard',
      icon: '🔰',
      subtitle: 'Recommended coverage',
      premium: 45,
      popular: true,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$150,000' },
        { label: 'Medical Evacuation & Repatriation', amount: '$75,000' },
        { label: 'Flight Delay (after 4 hrs)', amount: '$500' },
        { label: 'Trip Cancellation', amount: '$3,000' },
        { label: 'Lost / Delayed Baggage', amount: '$1,500' },
        { label: 'Personal Accident / AD&D', amount: '$100,000' },
        { label: 'Missed Connection', amount: '$750' },
        { label: 'Passport Loss & Replacement', amount: '$500' },
        { label: 'Personal Liability', amount: '$75,000' },
      ],
    },
    {
      id: 'premium-intl',
      tier: 'premium',
      name: 'Premium',
      icon: '👑',
      subtitle: 'Maximum peace of mind',
      premium: 79,
      coverages: [
        { label: 'Emergency Medical Expenses', amount: '$500,000' },
        { label: 'Medical Evacuation & Repatriation', amount: '$250,000' },
        { label: 'Flight Delay (after 3 hrs)', amount: '$1,000' },
        { label: 'Trip Cancellation', amount: '$10,000' },
        { label: 'Lost / Delayed Baggage', amount: '$3,500' },
        { label: 'Personal Accident / AD&D', amount: '$300,000' },
        { label: 'Missed Connection', amount: '$2,000' },
        { label: 'Passport Loss & Replacement', amount: '$1,000' },
        { label: 'Personal Liability', amount: '$200,000' },
      ],
    },
  ],
};

const KEY_CONDITIONS = [
  { icon: '✅', cls: 'green', text: 'Coverage begins at departure and ends upon arrival at the destination.' },
  { icon: '✅', cls: 'green', text: 'Passengers aged 3 months to 70 years are eligible for coverage.' },
  { icon: '✅', cls: 'green', text: 'Pre-existing conditions are covered under Premium plans only (up to plan limits).' },
  { icon: 'ℹ️', cls: 'blue', text: 'Claims must be filed within 30 days of the insured event.' },
  { icon: 'ℹ️', cls: 'blue', text: 'Flight delay compensation applies only after the specified minimum delay hours.' },
  { icon: '⚠️', cls: 'amber', text: 'Adventure sports and hazardous activities require a separate rider.' },
];

const EXCLUSIONS = [
  { icon: '✕', cls: 'red', text: 'Self-inflicted injuries or harm under the influence of alcohol/drugs.' },
  { icon: '✕', cls: 'red', text: 'Losses arising from war, terrorism, civil unrest, or nuclear events.' },
  { icon: '✕', cls: 'red', text: 'Pre-existing medical conditions (Basic & Standard plans).' },
  { icon: '✕', cls: 'red', text: 'Undeclared valuable items exceeding $500 per item.' },
  { icon: '✕', cls: 'red', text: 'Pandemics or government-mandated quarantine (unless specified).' },
  { icon: '✕', cls: 'red', text: 'Illegal activities or violation of local laws.' },
];

const CLAIM_STEPS = [
  { title: 'Report Incident', desc: 'Call our 24/7 assistance hotline or report online within 48 hours' },
  { title: 'Submit Documents', desc: 'Upload receipts, police reports, and medical records' },
  { title: 'Claim Review', desc: 'Our team reviews and verifies your claim within 5 business days' },
  { title: 'Get Paid', desc: 'Approved claims paid directly to your bank account within 3 days' },
];

// ─── Component ───────────────────────────────────────────────────
const TravelInsurance = ({ flightType, passengerCount, onInsuranceChange }) => {
  const [enabled, setEnabled] = useState(false);
  const [travelType, setTravelType] = useState(
    flightType === 'International' ? 'international' : 'domestic'
  );
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [detailModalPlan, setDetailModalPlan] = useState(null);

  const plans = INSURANCE_PLANS[travelType];

  const handleToggle = () => {
    const newState = !enabled;
    setEnabled(newState);
    if (!newState) {
      setSelectedPlan(null);
      onInsuranceChange(null);
    }
  };

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan.id);
    onInsuranceChange({
      planId: plan.id,
      planName: plan.name,
      tier: plan.tier,
      travelType,
      premiumPerPerson: plan.premium,
      totalPremium: plan.premium * passengerCount,
      coverages: plan.coverages,
    });
  };

  const handleTravelTypeChange = (type) => {
    setTravelType(type);
    setSelectedPlan(null);
    onInsuranceChange(null);
  };

  const getSelectedPlanData = () => {
    return plans.find((p) => p.id === selectedPlan);
  };

  return (
    <div className="travel-insurance-section">
      <h2>🛡️ Travel Insurance</h2>

      {/* ── Toggle Bar ── */}
      <div
        className={`insurance-toggle-bar ${enabled ? 'active' : ''}`}
        onClick={handleToggle}
        id="insurance-toggle"
      >
        <div className="insurance-toggle-left">
          <div className="insurance-shield-icon">🛡️</div>
          <div className="insurance-toggle-text">
            <h4>Add Flight & Travel Insurance</h4>
            <p>Protect against medical emergencies, delays, lost baggage & more</p>
          </div>
        </div>
        <div className="insurance-toggle-right">
          <div className={`insurance-toggle-switch ${enabled ? 'on' : ''}`}>
            <div className="toggle-knob" />
          </div>
        </div>
      </div>

      {enabled && (
        <>
          {/* ── Travel Type ── */}
          <div className="travel-type-selector">
            <button
              type="button"
              className={`travel-type-btn ${travelType === 'domestic' ? 'active' : ''}`}
              onClick={() => handleTravelTypeChange('domestic')}
              id="travel-type-domestic"
            >
              <span className="type-icon">🇮🇳</span>
              Domestic
            </button>
            <button
              type="button"
              className={`travel-type-btn ${travelType === 'international' ? 'active' : ''}`}
              onClick={() => handleTravelTypeChange('international')}
              id="travel-type-international"
            >
              <span className="type-icon">🌍</span>
              International
            </button>
          </div>

          {/* ── Plans Grid ── */}
          <div className="insurance-plans-grid">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`insurance-plan-card tier-${plan.tier} ${selectedPlan === plan.id ? 'selected' : ''}`}
                id={`plan-${plan.id}`}
              >
                {plan.popular && <div className="plan-popular-badge">POPULAR</div>}

                <div className="plan-header">
                  <span className="plan-tier-icon">{plan.icon}</span>
                  <div className="plan-tier-name">{plan.name}</div>
                  <div className="plan-tier-subtitle">{plan.subtitle}</div>
                </div>

                <div className="plan-price-block">
                  <div className="plan-price-amount">${plan.premium}</div>
                  <span className="plan-price-label">per person / trip</span>
                </div>

                <ul className="plan-coverage-highlights">
                  {plan.coverages.slice(0, 5).map((cov, idx) => (
                    <li key={idx}>
                      <span className="coverage-check">✓</span>
                      <span>{cov.label}</span>
                      <span className="coverage-amount">{cov.amount}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`plan-select-btn ${selectedPlan === plan.id ? 'selected' : ''}`}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {selectedPlan === plan.id ? '✓ Selected' : 'Select Plan'}
                </button>

                <button
                  type="button"
                  className="plan-view-details"
                  onClick={() => setDetailModalPlan(plan)}
                >
                  View Full Coverage & Details →
                </button>
              </div>
            ))}
          </div>

          {/* ── Selected Summary ── */}
          {selectedPlan && getSelectedPlanData() && (
            <div className="insurance-selected-summary">
              <div className="summary-check">✓</div>
              <div className="summary-text">
                <span>{getSelectedPlanData().name} Plan</span> ({travelType}) added for{' '}
                {passengerCount} passenger{passengerCount > 1 ? 's' : ''}
              </div>
              <div className="summary-price">
                +${getSelectedPlanData().premium * passengerCount}
              </div>
            </div>
          )}

          {!selectedPlan && (
            <p className="no-insurance-note">
              Select a plan above to add travel insurance to your booking
            </p>
          )}
        </>
      )}

      {/* ── Details Modal (rendered via Portal to escape stacking context) ── */}
      {detailModalPlan && createPortal(
        <div className="insurance-modal-overlay" onClick={() => setDetailModalPlan(null)}>
          <div className="insurance-modal" onClick={(e) => e.stopPropagation()}>
            <div className="insurance-modal-header">
              <h3>
                {detailModalPlan.icon} {detailModalPlan.name} Plan —{' '}
                {travelType === 'domestic' ? 'Domestic' : 'International'} Travel
              </h3>
              <button
                className="modal-close-btn"
                onClick={() => setDetailModalPlan(null)}
                id="close-insurance-modal"
              >
                ✕
              </button>
            </div>

            <div className="insurance-modal-body">
              {/* Coverage Table */}
              <div className="modal-section">
                <div className="modal-section-title">📋 Complete Coverage Details</div>
                <table className="coverage-table">
                  <thead>
                    <tr>
                      <th>Coverage Type</th>
                      <th>Maximum Benefit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailModalPlan.coverages.map((cov, idx) => (
                      <tr key={idx}>
                        <td className="coverage-label">{cov.label}</td>
                        <td className="coverage-value">{cov.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Premium */}
              <div className="modal-section">
                <div className="modal-section-title">💰 Premium</div>
                <div
                  style={{
                    background: '#f0fdf4',
                    border: '1px solid #86efac',
                    borderRadius: '10px',
                    padding: '1rem',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#15803d' }}>
                    ${detailModalPlan.premium}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 600 }}>
                    per person / per trip
                  </div>
                  {passengerCount > 1 && (
                    <div
                      style={{
                        marginTop: '0.5rem',
                        fontSize: '0.82rem',
                        color: '#475569',
                        fontWeight: 600,
                      }}
                    >
                      Total for {passengerCount} passengers:{' '}
                      <strong style={{ color: '#15803d' }}>
                        ${detailModalPlan.premium * passengerCount}
                      </strong>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Conditions */}
              <div className="modal-section">
                <div className="modal-section-title">📌 Key Conditions</div>
                <ul className="modal-info-list">
                  {KEY_CONDITIONS.map((item, idx) => (
                    <li key={idx}>
                      <span className={`info-icon ${item.cls}`}>{item.icon}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="modal-section">
                <div className="modal-section-title">🚫 Exclusions</div>
                <ul className="modal-info-list">
                  {EXCLUSIONS.map((item, idx) => (
                    <li key={idx}>
                      <span className={`info-icon ${item.cls}`}>{item.icon}</span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Claim Process */}
              <div className="modal-section">
                <div className="modal-section-title">📝 Claim Process</div>
                <div className="claim-process-steps">
                  {CLAIM_STEPS.map((step, idx) => (
                    <div key={idx} className="claim-step">
                      <div className="claim-step-number">{idx + 1}</div>
                      <div className="claim-step-title">{step.title}</div>
                      <div className="claim-step-desc">{step.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default TravelInsurance;
