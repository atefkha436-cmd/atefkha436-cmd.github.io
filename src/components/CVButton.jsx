import { Download } from "lucide-react";
import { downloadCV } from "../lib.js";

const CVButton = ({ cls = "" }) => (
  <button className={"btn solid " + cls} onClick={downloadCV}>
    <Download size={16} /> DOWNLOAD MY CV
  </button>
);

export default CVButton;
