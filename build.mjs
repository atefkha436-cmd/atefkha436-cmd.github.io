import { build } from "esbuild";
import fs from "fs";
const uri = (f, type) =>
  fs.existsSync(f) ? `data:${type};base64,${fs.readFileSync(f).toString("base64")}` : "";
fs.writeFileSync(
  "src/assets.gen.js",
  `export const portrait = "${uri("assets/portrait.jpg", "image/jpeg")}";\nexport const cv = "${uri("assets/cv.pdf", "application/pdf")}";\nexport const avatar = "${uri("assets/avatar.jpg", "image/jpeg")}";\nexport const certs = {${["pentest", "cloud", "humavolve", "php"].map((k) => `${k}:"${uri(`assets/cert-${k}.jpg`, "image/jpeg")}"`).join(",")}};\n`,
);
const out = await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  write: false,
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = out.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const css = fs.readFileSync("src/styles/style.css", "utf8");

fs.writeFileSync(
  "index.html",
  `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Atef Khaled — Web Security Portfolio</title>
<meta name="claude:search" content="Atef Khaled's cybersecurity portfolio: overview, experience and certifications, skills and contact pages. Black and silver design with a simulated security automation console.">
<meta name="description" content="Junior Web Application Penetration Tester | Bug Bounty Hunter">
<meta property="og:type" content="website">
<meta property="og:url" content="https://atefkha436-cmd.github.io/">
<meta property="og:title" content="Atef Khaled — Web Security Portfolio">
<meta property="og:description" content="Junior Web Application Penetration Tester | Bug Bounty Hunter">
<meta property="og:image" content="https://atefkha436-cmd.github.io/assets/portrait.jpg">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head>
<body><div id="root"></div><script>${js}</script></body></html>`,
);
