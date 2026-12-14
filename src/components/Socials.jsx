import { Briefcase, Code2, Shield, MessageCircle, Users, Camera } from "lucide-react";
import { CONFIG as C } from "../config.js";

const Socials = () => (
  <div className="socials">
    {[
      [C.linkedin, Briefcase, "LinkedIn"],
      [C.github, Code2, "GitHub"],
      [C.whatsapp, MessageCircle, "WhatsApp"],
      [C.labsIndex, Shield, "PortSwigger labs"],
      [C.facebook, Users, "Facebook"],
      [C.instagram, Camera, "Instagram"],
    ].map(([h, I, l]) => (
      <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} title={l}>
        <I size={17} />
      </a>
    ))}
  </div>
);

export default Socials;
