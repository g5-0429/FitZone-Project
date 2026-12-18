import { WEEKLY_SCHEDULE } from '../gymService';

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
