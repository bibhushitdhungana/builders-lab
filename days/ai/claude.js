// Shared helper for the AI builds (Days 22-24).
// Your API key is kept only in this browser (localStorage). It is never put in the code or on GitHub.
import Anthropic from "https://esm.sh/@anthropic-ai/sdk";

export const MODEL = "claude-opus-5-5";
const KEY = "anthropic-api-key";

export function getKey() { return localStorage.getItem(KEY) || ""; }
export function setKey(k) { k ? localStorage.setItem(KEY, k.trim()) : localStorage.removeItem(KEY); }

export function client() {
  const apiKey = getKey();
  if (!apiKey) throw new Error("Add your Anthropic API key first (top of the page).");
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

// Common request options: low effort for speed, server-side fallback if the model declines.
export const BASE = {
  model: MODEL,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
};

export function textOf(response) {
  if (response.stop_reason === "refusal") return "Sorry, Claude declined this request.";
  return response.content.filter(b => b.type === "text").map(b => b.text).join("");
}

// Small key box that every AI page shows at the top.
export function mountKeyBox(el) {
  const draw = () => {
    el.innerHTML = getKey()
      ? `<span class="muted">🔑 API key saved in this browser.</span> <button id="forget" style="flex:0 0 auto">Remove key</button>`
      : `<input id="keyIn" type="password" placeholder="Paste your Anthropic API key (sk-ant-...)" style="flex:4"><button id="saveKey" class="primary" style="flex:0 0 auto">Save</button>`;
    el.querySelector("#forget")?.addEventListener("click", () => { setKey(""); draw(); });
    el.querySelector("#saveKey")?.addEventListener("click", () => { setKey(el.querySelector("#keyIn").value); draw(); });
  };
  el.className = "row panel"; draw();
}
