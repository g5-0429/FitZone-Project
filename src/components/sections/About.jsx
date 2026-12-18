import { Link } from 'react-router-dom';

function About({ showCoachesLink = true }) {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-image">
          <div className="image-caption">
            <span>FITZONE STANDARD</span>
            <strong>
              Discipline builds
              <br />
              freedom.
            </strong>
          </div>
        </div>

        <div className="about-content">
          <p className="eyebrow">ABOUT FITZONE</p>
          <h2>
            Better fitness.
            <br />
            <span>Brighter you.</span>
          </h2>
          <p>
            FitZone is more than a gym — it’s a community. We help you achieve your fitness goals through expert guidance, modern facilities and a supportive environment.
          </p>

          <div className="value-grid">
            <div>
              <span>◎</span>
              <h3>Our mission</h3>
              <p>Make fitness accessible, fun and sustainable.</p>
            </div>
            <div>
              <span>✦</span>
              <h3>Our values</h3>
              <p>Discipline, support, progress and results.</p>
            </div>
          </div>

          {showCoachesLink && (
            <Link to="/about#trainers" className="text-link">
              Meet your coaches <span>→</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default About;
