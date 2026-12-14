import { ExternalLink } from "lucide-react";
import { CONFIG as C } from "../config.js";
import { EXPERIENCE, CASES, CERTS } from "../data.js";
import Console from "../components/Console.jsx";
import Progress from "../components/Progress.jsx";
import Cert from "../components/Cert.jsx";

function Experience() {
  return (
    <>
      <h1>Experience &amp; Certifications</h1>
      <ol className="timeline">
        {EXPERIENCE.map(([r, o, d, t]) => (
          <li key={r}>
            <div className="card">
              <span className="tag">{d}</span>
              <h3>{r}</h3>
              <p>{o}</p>
              <p className="muted">{t}</p>
            </div>
          </li>
        ))}
      </ol>
      <Progress />
      <section className="card">
        <div className="row">
          <a className="btn" href={C.labsIndex} target="_blank" rel="noreferrer">
            Official labs index <ExternalLink size={14} />
          </a>
        </div>
      </section>
      <h2 className="sec">Projects &amp; Sanitized Case Studies</h2>
      <div className="grid two">
        {CASES.map(([t, s, tags, items, res, repo]) => (
          <article className="card" key={t}>
            <h3>{t}</h3>
            <p className="dim">{s}</p>
            <div className="chips">
              {tags.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <ul>
              {items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="muted">{res}</p>
            {repo && (
              <a className="btn" href={repo} target="_blank" rel="noreferrer">
                View on GitHub <ExternalLink size={14} />
              </a>
            )}
          </article>
        ))}
      </div>
      <Console />
      <h2 className="sec">Certifications &amp; Training</h2>
      <p className="dim">Select a certificate to enlarge it.</p>
      <div className="grid two">
        {CERTS.map(([id, title, org, meta]) => (
          <Cert key={id} {...{ id, title, org, meta }} />
        ))}
      </div>
    </>
  );
}

export default Experience;
