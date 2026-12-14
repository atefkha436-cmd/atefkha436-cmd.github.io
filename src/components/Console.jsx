import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipForward, RotateCcw, Terminal } from "lucide-react";
import { PIPELINES } from "../data.js";

function Console() {
  const [p, setP] = useState(0);
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(false);
  const box = useRef();
  const steps = PIPELINES[p].steps;
  useEffect(() => {
    if (!on) return;
    if (step >= steps.length) return setOn(false);
    const t = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(t);
  }, [on, step, p]);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [step]);
  const pick = (i) => {
    setP(i);
    setStep(0);
    setOn(false);
  };
  return (
    <section className="card term">
      <header>
        <h3>
          <Terminal size={16} /> AI &amp; Offensive Security Automation Console
        </h3>
        <span className="tag">SIMULATION · SAMPLE DATA · NO LIVE TARGETS</span>
      </header>
      <div className="tabs">
        {PIPELINES.map((x, i) => (
          <button key={x.name} aria-pressed={i === p} onClick={() => pick(i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="screen" ref={box}>
        {step === 0 && <p className="dim">Ready. Press Play or Run Next Step.</p>}
        {steps.slice(0, step).map(([cmd, out], i) => (
          <div key={p + "-" + i} className="line">
            <p>{cmd}</p>
            <pre>{out}</pre>
          </div>
        ))}
        {step >= steps.length && <p className="dim">— pipeline complete —</p>}
      </div>
      <div className="controls">
        <button
          className="btn"
          onClick={() => {
            if (step >= steps.length) setStep(0);
            setOn(!on);
          }}
        >
          {on ? <Pause size={15} /> : <Play size={15} />} {on ? "Pause" : "Play"}
        </button>
        <button
          className="btn"
          disabled={step >= steps.length}
          onClick={() => {
            setOn(false);
            setStep(step + 1);
          }}
        >
          <SkipForward size={15} /> Run Next Step
        </button>
        <button
          className="btn"
          onClick={() => {
            setOn(false);
            setStep(0);
          }}
        >
          <RotateCcw size={15} /> Reset
        </button>
        <span className="dim">
          {Math.min(step, steps.length)}/{steps.length}
        </span>
      </div>
    </section>
  );
}

export default Console;
