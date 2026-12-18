import MembershipForm from '../components/sections/MembershipForm';
import Plans from '../components/sections/Plans';

function PlansPage() {
  const scrollToRegister = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <p className="eyebrow">INVEST IN YOURSELF</p>
          <h1>
            Find your <span>fit.</span>
          </h1>
          <p>Choose a membership that meets you where you are.</p>
        </div>
      </div>

      <Plans onSelectPlan={scrollToRegister} />

      <MembershipForm />
    </>
  );
}

export default PlansPage;
