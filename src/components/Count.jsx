import { useEffect, useState } from "react";
import { reducedMotion } from "../lib.js";

function Count({ to, suffix = "" }) {
  const [n, set] = useState(reducedMotion ? to : 0);
  useEffect(() => {
    if (reducedMotion) return;
    let raf, t0;
    const f = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1200, 1);
      set(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

export default Count;
