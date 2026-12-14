import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CONFIG as C } from "../config.js";

function Cert({ id, title, org, meta }) {
  const image = C.assets.certs[id];
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setZoom(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  const alt = title + " certificate";

  return (
    <article className="card cert">
      <button className="drop" onClick={() => setZoom(true)} aria-label={"Enlarge " + alt}>
        <img src={image} alt={alt} />
      </button>
      <h4>{title}</h4>
      <p className="muted">{org}</p>
      <p className="dim">{meta}</p>
      {zoom &&
        createPortal(
          <button className="zoom" onClick={() => setZoom(false)} aria-label="Close">
            <img src={image} alt={alt} />
          </button>,
          document.body,
        )}
    </article>
  );
}

export default Cert;
