import { LEVELS } from "../data.js";
import Count from "./Count.jsx";

function Progress() {
  return (
    <section className="card">
      <h3>PortSwigger Web Security Academy</h3>
      <div className="bar" role="img" aria-label="29 Apprentice, 59 Practitioner, 12 Expert">
        {LEVELS.map(([l, n]) => (
          <i key={l} className={l} style={{ flex: n }} />
        ))}
      </div>
      <div className="legend">
        {LEVELS.map(([l, n]) => (
          <div key={l} className={l}>
            <b>
              <Count to={n} />
            </b>
            <span>{l}</span>
          </div>
        ))}
        <div>
          <b>
            <Count to={100} />
          </b>
          <span>Total</span>
        </div>
      </div>
    </section>
  );
}

export default Progress;
