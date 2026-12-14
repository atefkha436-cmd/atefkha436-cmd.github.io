import { useEffect, useState } from "react";
import { LayoutDashboard, Briefcase, Wrench, Mail, Download, Menu, X } from "lucide-react";
import { CONFIG as C } from "./config.js";
import { setNotifier, downloadCV } from "./lib.js";
import CVButton from "./components/CVButton.jsx";
import Portrait from "./components/Portrait.jsx";
import Socials from "./components/Socials.jsx";
import Overview from "./pages/Overview.jsx";
import Experience from "./pages/Experience.jsx";
import Skills from "./pages/Skills.jsx";
import Contact from "./pages/Contact.jsx";

const ROUTES = [
  ["overview", "Overview", LayoutDashboard, Overview],
  ["experience", "Experience", Briefcase, Experience],
  ["skills", "Skills", Wrench, Skills],
  ["contact", "Contact", Mail, Contact],
];
const current = () => ROUTES.find((r) => "#" + r[0] === location.hash) || ROUTES[0];

function App() {
  const [route, setRoute] = useState(current);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  setNotifier((message) => {
    setToast(message);
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(""), 3500);
  });
  useEffect(() => {
    const h = () => {
      setRoute(current());
      setOpen(false);
      scrollTo(0, 0);
    };
    const k = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("hashchange", h);
    addEventListener("keydown", k);
    return () => {
      removeEventListener("hashchange", h);
      removeEventListener("keydown", k);
    };
  }, []);
  const [id, , , Page] = route;
  return (
    <>
      <div className="top">
        <button
          className="icon"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu />
        </button>
        <b>{C.name}</b>
        <button className="icon" onClick={downloadCV} aria-label="Download my CV">
          <Download />
        </button>
      </div>
      {open && <div className="shade" onClick={() => setOpen(false)} />}
      <aside className={open ? "open" : ""}>
        <button className="icon close" onClick={() => setOpen(false)} aria-label="Close menu">
          <X />
        </button>
        <Portrait cls="avatar" src={C.assets.avatar} />
        <b className="name">{C.name}</b>
        <span className="dim">Web Penetration Tester</span>
        <nav>
          {ROUTES.map(([r, l, I]) => (
            <a
              key={r}
              href={"#" + r}
              aria-current={r === id ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <I size={17} /> {l}
            </a>
          ))}
        </nav>
        <Socials />
        <CVButton cls="wide" />
      </aside>
      <main key={id}>
        <Page />
      </main>
      <div className={"toast" + (toast ? " show" : "")} role="status">
        {toast}
      </div>
    </>
  );
}

export default App;
