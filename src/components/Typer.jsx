import { useEffect, useState } from "react";
import { ROLES } from "../data.js";
import { reducedMotion } from "../lib.js";

function Typer() {
  const [s, set] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    if (reducedMotion) return;
    const w = ROLES[s.i];
    const t = setTimeout(
      () => {
        if (!s.del && s.n === w.length) set({ ...s, del: true });
        else if (s.del && s.n === 0) set({ i: (s.i + 1) % ROLES.length, n: 0, del: false });
        else set({ ...s, n: s.n + (s.del ? -1 : 1) });
      },
      !s.del && s.n === w.length ? 1500 : s.del ? 35 : 75,
    );
    return () => clearTimeout(t);
  }, [s]);
  return (
    <div className="typer">
      &gt; {reducedMotion ? ROLES.join(" · ") : ROLES[s.i].slice(0, s.n)}
      <span className="caret" />
    </div>
  );
}

export default Typer;
