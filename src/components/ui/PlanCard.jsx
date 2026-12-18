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

export default PlanCard;
