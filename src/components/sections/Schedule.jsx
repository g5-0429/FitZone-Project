const WEEKLY_SCHEDULE = [
  { day: 'Monday', morning: 'Strength training', afternoon: 'Cardio', evening: 'Chest & triceps' },
  { day: 'Tuesday', morning: 'Cardio', afternoon: 'Yoga', evening: 'Back & biceps' },
  { day: 'Wednesday', morning: 'Leg workout', afternoon: 'Mobility', evening: 'Legs & abs' },
  { day: 'Thursday', morning: 'Strength training', afternoon: 'Yoga', evening: 'Shoulders' },
  { day: 'Friday', morning: 'Cardio', afternoon: 'Functional training', evening: 'Full body' },
  { day: 'Saturday', morning: 'HIIT', afternoon: 'Stretching', evening: 'Cross training' },
];

function Schedule() {
  return (
    <section className="section schedule-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PLAN YOUR WEEK</p>
            <h2>
              Find your <span>rhythm.</span>
            </h2>
            <p>A sample weekly schedule to help you stay consistent.</p>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Morning</th>
                <th>Afternoon</th>
                <th>Evening</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_SCHEDULE.map((item) => (
                <tr key={item.day}>
                  <th scope="row">{item.day}</th>
                  <td>{item.morning}</td>
                  <td>{item.afternoon}</td>
                  <td>{item.evening}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Schedule;
