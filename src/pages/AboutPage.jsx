import { Link } from 'react-router-dom';
import About from '../components/sections/About';
import Trainers from '../components/sections/Trainers';

function AboutPage() {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <p className="eyebrow">THE FITZONE DIFFERENCE</p>
          <h1>
            Built around <span>your progress.</span>
          </h1>
          <p>Good coaching. Great people. A healthier you.</p>
        </div>
      </div>

      <About showCoachesLink={false} />

      <Trainers />

      <section className="section simple-cta">
        <div className="container">
          <h2>Your goals deserve a plan.</h2>
          <Link to="/plans" className="btn">
            Explore memberships →
          </Link>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
