import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow">STRONGER · FITTER · HEALTHIER</p>
          <h1>
            Transform Your
            <br />
            <span>Body.</span>
          </h1>
          <p className="hero-text">
            Build strength, confidence and a healthier lifestyle with FitZone. Your next chapter starts with one workout.
          </p>
          <div className="hero-buttons">
            <Link to="/plans" className="btn">
              Get Started <span>↗</span>
            </Link>
            <Link to="/about" className="btn btn-outline">
              Our Story
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-bottom container">
        <div>
          <span className="feature-icon">✳</span>
          <p>
            <strong>Expert trainers</strong>
            <small>Certified & experienced</small>
          </p>
        </div>
        <div>
          <span className="feature-icon">♡</span>
          <p>
            <strong>Modern equipment</strong>
            <small>Built for your progress</small>
          </p>
        </div>
        <div>
          <span className="feature-icon">◎</span>
          <p>
            <strong>Supportive community</strong>
            <small>You're never alone</small>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
