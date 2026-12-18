import { useEffect, useState } from 'react';
import { createRegistration, FALLBACK_PLANS, fetchPlans } from '../gymService';
import { usePlanStore } from '../store';

function FormField({ label, name, error, as = 'input', children, ...props }) {
  const Tag = as;

  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {as === 'select' ? (
        <select id={name} name={name} aria-invalid={Boolean(error)} {...props}>
          {children}
        </select>
      ) : (
        <Tag id={name} name={name} aria-invalid={Boolean(error)} {...props} />
      )}
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}

const initialForm = {
  name: '',
  email: '',
  phone: '',
  age: '',
  message: '',
};

function MembershipForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [planOptions, setPlanOptions] = useState(FALLBACK_PLANS);

  const selectedPlan = usePlanStore((state) => state.selectedPlan);
  const billingCycle = usePlanStore((state) => state.billingCycle);
  const setSelectedPlan = usePlanStore((state) => state.setSelectedPlan);
  const clearSelectedPlan = usePlanStore((state) => state.clearSelectedPlan);

  useEffect(() => {
    let active = true;

    async function loadPlanOptions() {
      try {
        const { data } = await fetchPlans();
        if (active && data.length) {
          setPlanOptions(data);
        }
      } catch {
        // Fallback plans already loaded in state.
      }
    }

    loadPlanOptions();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'plan') {
      setSelectedPlan(value);
      setErrors((current) => ({ ...current, plan: '' }));
      setSubmitError('');
      setSubmitted(false);
      return;
    }

    if (name === 'name' && !/^[a-zA-Z\s.'-]*$/.test(value)) return;
    if (name === 'phone' && (!/^\d*$/.test(value) || value.length > 10)) return;
    if (name === 'age' && (!/^\d*$/.test(value) || value.length > 2)) return;

    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
    setSubmitted(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (formData.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.';
    if (!/^\d{10}$/.test(formData.phone)) nextErrors.phone = 'Phone number must contain exactly 10 digits.';
    if (Number(formData.age) < 14 || Number(formData.age) > 80) nextErrors.age = 'Age must be between 14 and 80.';
    if (!selectedPlan) nextErrors.plan = 'Please choose a membership plan.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      await createRegistration({ ...formData, plan: selectedPlan });
      setSubmitted(true);
      setFormData(initialForm);
      clearSelectedPlan();
    } catch (err) {
      setSubmitError(err.message || 'Could not save your registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">MEMBERSHIP REGISTRATION</p>
          <h2>
            Ready to feel
            <br />
            <span>your strongest?</span>
          </h2>
          <p>
            Pick your preferred plan above and it will auto-select in the registration form.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <h3>Join FitZone</h3>
            <p>
              {selectedPlan
                ? `Selected: ${selectedPlan} Plan (${billingCycle === 'annual' ? 'Annual · 20% off' : 'Monthly'})`
                : "Fill in your details and we'll save your membership request."}
            </p>
          </div>

          {submitted && (
            <div className="success-message" role="status">
              Registration saved to Supabase. Welcome to FitZone!
            </div>
          )}

          {submitError && (
            <div className="error-message" role="alert">
              {submitError}
            </div>
          )}

          <div className="form-grid">
            <FormField
              label="Full name *"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              error={errors.name}
              required
            />
            <FormField
              label="Email address *"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
              required
            />
            <FormField
              label="Phone number *"
              name="phone"
              type="tel"
              inputMode="numeric"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit number"
              error={errors.phone}
              required
            />
            <FormField
              label="Age *"
              name="age"
              type="number"
              min="14"
              max="80"
              value={formData.age}
              onChange={handleChange}
              placeholder="Your age"
              error={errors.age}
              required
            />
            <FormField
              label="Membership plan *"
              name="plan"
              as="select"
              value={selectedPlan}
              onChange={handleChange}
              error={errors.plan}
              required
            >
              <option value="">Select a plan</option>
              {planOptions.map((plan) => (
                <option key={plan.id} value={plan.name}>
                  {plan.name}
                </option>
              ))}
            </FormField>
            <FormField
              label="Message (optional)"
              name="message"
              as="textarea"
              rows="3"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your goals…"
            />
          </div>

          <button type="submit" className="btn form-submit" disabled={submitting}>
            {submitting ? 'Saving registration…' : 'Submit registration'} <span>→</span>
          </button>
        </form>
      </div>
    </section>
  );
}

export default MembershipForm;
