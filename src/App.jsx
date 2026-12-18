import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import About from './components/About';
import Hero from './components/Hero';
import { Footer, Navbar } from './components/Layout';
import MembershipForm from './components/MembershipForm';
import Plans from './components/Plans';
import Schedule from './components/Schedule';
import Trainers from './components/Trainers';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Trainers preview />
      <Plans preview />
      <Schedule />
    </>
  );
}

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

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route
            path="*"
            element={
              <div className="not-found container">
                <h1>Page not found</h1>
                <p>Let's get you back on track.</p>
                <Link className="btn" to="/">
                  Back home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
