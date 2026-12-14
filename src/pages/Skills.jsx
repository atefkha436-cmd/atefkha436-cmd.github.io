import { SKILLS } from "../data.js";

const Skills = () => (
  <>
    <h1>Cybersecurity Skills</h1>
    {SKILLS.map(([t, list]) => (
      <section className="card" key={t}>
        <h3>{t}</h3>
        <div className="chips big">
          {list.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>
    ))}
  </>
);

export default Skills;
