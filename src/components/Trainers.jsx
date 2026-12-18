import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTrainers } from '../gymService';

function TrainerCard({ trainer }) {
  return (
    <article className="trainer-card">
      <div className="trainer-image">
        <img src={trainer.image} alt={trainer.name} loading="lazy" />
      </div>

      <div className="trainer-card-body">
        <p className="trainer-specialty">{trainer.specialty}</p>
        <h3>{trainer.name}</h3>
        <p className="trainer-bio">{trainer.bio}</p>
        <div className="trainer-experience">
          <span>✦</span> {trainer.experience} years experience
        </div>
      </div>
    </article>
  );
}

function Trainers({ preview = false }) {
  const [trainers, setTrainers] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  const loadTrainers = useCallback(async () => {
    setError('');
    setStatus('loading');
    try {
      const { data } = await fetchTrainers();
      setTrainers(data);
      setStatus('success');
    } catch (err) {
      setError(err.message || 'We could not load trainers. Please try again.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const { data } = await fetchTrainers();
        if (active) {
          setTrainers(data);
          setStatus('success');
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'We could not load trainers. Please try again.');
          setStatus('error');
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  const visible = preview ? trainers.slice(0, 3) : trainers;

  return (
    <section id="trainers" className="section trainers-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR TEAM, YOUR SUPPORT</p>
            <h2>
              Meet our <span>expert trainers.</span>
            </h2>
            <p>Real coaching. Personal guidance. Progress you can feel.</p>
          </div>
          {preview && (
            <Link to="/about#trainers" className="text-link">
              All trainers →
            </Link>
          )}
        </div>

        {status === 'loading' && (
          <div className="status-panel">
            <span className="spinner" /> Loading our trainers…
          </div>
        )}

        {status === 'error' && (
          <div className="status-panel error-panel" role="alert">
            <span>{error}</span>
            <button type="button" className="btn" onClick={loadTrainers}>
              Try again
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="trainers-container">
            {visible.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Trainers;
