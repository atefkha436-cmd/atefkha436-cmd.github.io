import { ArrowRight } from "lucide-react";
import { CONFIG as C } from "../config.js";
import { SUMMARY } from "../data.js";
import CVButton from "../components/CVButton.jsx";
import Portrait from "../components/Portrait.jsx";
import Count from "../components/Count.jsx";
import Typer from "../components/Typer.jsx";
import Console from "../components/Console.jsx";
import Progress from "../components/Progress.jsx";

function Overview() {
  return (
    <>
      <div className="hero">
        <div className="frame">
          <Portrait cls="photo" />
          <i className="c tl" />
          <i className="c tr" />
          <i className="c bl" />
          <i className="c br" />
          <i className="scan" />
        </div>
        <div>
          <h1>
            Finding Vulnerabilities.
            <br />
            Strengthening Web Security.
          </h1>
          <h2>{C.title}</h2>
          <Typer />
          {SUMMARY.map((s) => (
            <p key={s} className="muted">
              {s}
            </p>
          ))}
          <div className="row">
            <CVButton />
            <a className="btn" href="#experience">
              Explore My Security Journey <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
      <div className="grid stats">
        {[
          [<Count to={100} />, "Solved PortSwigger Labs"],
          [<Count to={12} />, "Expert Labs"],
          [
            <>
              <Count to={90} />
              -Hour
            </>,
            "Penetration Testing Internship",
          ],
          ["Web & API", "Security"],
        ].map(([v, l]) => (
          <div className="card stat" key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <Console />
      <Progress />
    </>
  );
}

export default Overview;
