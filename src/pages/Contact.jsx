import { useState } from "react";
import {
  Briefcase,
  Mail,
  Copy,
  Code2,
  Shield,
  MessageCircle,
  Phone,
  MapPin,
  Users,
  Camera,
} from "lucide-react";
import { CONFIG as C } from "../config.js";
import { notify, copy } from "../lib.js";

function Contact() {
  const [f, set] = useState({ name: "", email: "", subject: "", message: "" });
  const [mailto, setMailto] = useState("");
  const body = `${f.message}\n\n${f.name} <${f.email}>`;
  const send = async (e) => {
    e.preventDefault();
    if (C.formspreeEndpoint) {
      try {
        const r = await fetch(C.formspreeEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(f),
        });
        notify(r.ok ? "Message sent" : "Sending failed");
      } catch {
        notify("Sending failed");
      }
      return;
    }
    const link = `mailto:${C.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`;
    setMailto(link);
    location.href = link;
  };
  const field = (k, l, type = "text") => (
    <label className="field">
      {l}
      {k === "message" ? (
        <textarea
          required
          rows="5"
          value={f[k]}
          onChange={(e) => set({ ...f, [k]: e.target.value })}
        />
      ) : (
        <input
          required
          type={type}
          value={f[k]}
          onChange={(e) => set({ ...f, [k]: e.target.value })}
        />
      )}
    </label>
  );
  return (
    <>
      <h1>Contact</h1>
      <div className="grid three">
        {[
          [Mail, C.email],
          [Phone, C.phone],
          [MapPin, C.location],
        ].map(([I, v]) => (
          <div className="card social" key={v}>
            <I size={20} />
            <b className="sel">{v}</b>
            <button className="btn" onClick={() => copy(v)}>
              <Copy size={14} /> Copy
            </button>
          </div>
        ))}
      </div>
      <div className="grid three">
        {[
          [C.linkedin, Briefcase, "LinkedIn", "in/atef-khaled"],
          [C.github, Code2, "GitHub", "atefkha436-cmd"],
          [C.labsIndex, Shield, "PortSwigger", "Academy labs index"],
          [C.whatsapp, MessageCircle, "WhatsApp", C.phone],
          [C.facebook, Users, "Facebook", "atef.khaled.794"],
          [C.instagram, Camera, "Instagram", "@atef__khaled"],
        ].map(([h, I, l, s]) => (
          <a className="card social" key={l} href={h} target="_blank" rel="noreferrer">
            <I size={20} />
            <b>{l}</b>
            <span className="muted">{s}</span>
          </a>
        ))}
      </div>
      <form className="card" onSubmit={send}>
        <div className="grid two">
          {field("name", "Name")}
          {field("email", "Email", "email")}
        </div>
        {field("subject", "Subject")}
        {field("message", "Message")}
        <button className="btn solid" type="submit">
          <Mail size={15} /> {C.formspreeEndpoint ? "Send Message" : "Open in Email App"}
        </button>
        {mailto && (
          <p className="muted">
            Your email app should open with a draft. If nothing happened,{" "}
            <a href={mailto}>try this link</a> or{" "}
            <button
              type="button"
              className="link"
              onClick={() => copy(`To: ${C.email}\nSubject: ${f.subject}\n\n${body}`)}
            >
              copy the message
            </button>
            .
          </p>
        )}
      </form>
    </>
  );
}

export default Contact;
