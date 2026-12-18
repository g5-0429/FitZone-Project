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

export default TrainerCard;
