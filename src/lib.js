import { CONFIG as C } from "./config.js";

export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

let notifier = () => {};
export const setNotifier = (fn) => {
  notifier = fn;
};
export const notify = (message) => notifier(message);

export async function downloadCV() {
  if (!C.assets.cv) return notify("The CV PDF has not been added yet.");
  try {
    const blob = await (await fetch(C.assets.cv)).blob();
    const d = window.claude?.use ? await window.claude.use("downloads") : null;
    if (d) return await d.save({ filename: C.assets.cvFileName, data: blob });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = C.assets.cvFileName;
    a.click();
  } catch {
    notify("Download was not completed.");
  }
}
export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notify("Copied");
  } catch {
    notify("Copy blocked. Select the text and copy it manually.");
  }
}
