import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPlans } from '../gymService';
import { usePlanStore } from '../store';

const PLAN_META = {
  basic: { icon: '♙', description: 'A strong start for beginners' },
  premium: { icon: '✳', description: 'Best value for steady progress' },
  elite: { icon: '◇', description: 'Complete coaching & nutrition' },
};

function PlanCard({
  plan,
  popular = false,
  selected = false,
  billingCycle = 'monthly',
  onSelect,
}) {
  if (!plan) return null;

  const meta = PLAN_META[plan.id] || { icon: '✦', description: 'Flexible monthly plan' };
  const basePrice = Number(plan.price || 0);
  const displayPrice = billingCycle === 'annual' ? Math.round(basePrice * 0.8) : basePrice;

  return (
    <article
      className={`plan-card ${popular ? 'popular' : ''} ${selected ? 'selected' : ''}`}
      onClick={() => onSelect?.(plan)}
    >
      {popular && <span className="popular-label">MOST POPULAR</span>}

      <div className="plan-icon">{meta.icon}</div>

      <h3>{plan.name}</h3>
      <p className="plan-description">{meta.description}</p>

      <div className="price-wrap">
        <p className="price">
          ₹{displayPrice.toLocaleString('en-IN')}
          <small> / month</small>
        </p>
        {billingCycle === 'annual' && (
          <p className="plan-subprice">
            Billed ₹{(displayPrice * 12).toLocaleString('en-IN')} / year · Save 20%
          </p>
        )}
      </div>

      <ul>
        {(plan.features || []).map((feature, index) => (
          <li key={`${feature}-${index}`}>
            <span>✓</span> {feature}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`btn plan-btn ${selected ? 'added' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.(plan);
        }}
      >
        {selected ? 'Selected Plan ✓' : 'Register Now'} <span>→</span>
      </button>
    </article>
  );
}

function Plans({ preview = false, onSelectPlan }) {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const selectedPlan = usePlanStore((state) => state.selectedPlan);
  const billingCycle = usePlanStore((state) => state.billingCycle);
  const setSelectedPlan = usePlanStore((state) => state.setSelectedPlan);
  const setBillingCycle = usePlanStore((state) => state.setBillingCycle);

  const loadPlans = useCallback(async () => {
    setError('');
    setStatus('loading');
    try {
      const { data } = await fetchPlans();
      setPlans(data);
      setStatus('success');
    } catch (err) {
      setError(err.message || 'We could not load membership plans.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const { data } = await fetchPlans();
        if (active) {
          setPlans(data);
          setStatus('success');
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'We could not load membership plans.');
          setStatus('error');
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan.name);

    if (onSelectPlan) {
      onSelectPlan(plan);
      return;
    }

    navigate('/plans#register');
  };

  return (
    <section id="plans" className="section plans-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MEMBERSHIP PLANS</p>
            <h2>
              Choose the plan <span>that fits you.</span>
            </h2>
            <p>Simple options for every goal. No hidden fees — cancel anytime.</p>
          </div>

          <div className="plans-heading-actions">
            <div className="billing-toggle" role="group" aria-label="Billing cycle">
              <button
                type="button"
                className={`billing-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`billing-btn ${billingCycle === 'annual' ? 'active' : ''}`}
                onClick={() => setBillingCycle('annual')}
              >
                Annual <span className="save-pill">-20%</span>
              </button>
            </div>

            {preview && (
              <Link to="/plans" className="text-link">
                Compare plans →
              </Link>
            )}
          </div>
        </div>

        {status === 'loading' && (
          <div className="status-panel">
            <span className="spinner" /> Loading membership plans…
          </div>
        )}

        {status === 'error' && (
          <div className="status-panel error-panel" role="alert">
            <span>{error}</span>
            <button type="button" className="btn" onClick={loadPlans}>
              Try again
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="plans-container">
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                popular={Boolean(plan.is_popular ?? plan.id === 'premium')}
                selected={selectedPlan === plan.name}
                billingCycle={billingCycle}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>
        )}

        <p className="plan-note">
          {billingCycle === 'annual'
            ? 'Annual plans save 20% compared to monthly billing. Choose a plan to register.'
            : 'All plans include flexible monthly billing. Switch to Annual to save 20%.'}
        </p>
      </div>
    </section>
  );
}

export default Plans;
