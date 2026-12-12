// Typing effect: cycles through a few words
const words = ["exploring tech", "building daily", "30 days, 30 builds", "seeing how far tech has come"];
const el = document.getElementById("typed");
let w = 0, i = 0, deleting = false;

function tick() {
  const word = words[w];
  el.textContent = word.slice(0, i);
  if (!deleting && i < word.length) i++;
  else if (deleting && i > 0) i--;
  else if (!deleting) { deleting = true; return setTimeout(tick, 1400); }
  else { deleting = false; w = (w + 1) % words.length; }
  setTimeout(tick, deleting ? 40 : 80);
}
tick();

// 30 dots, one per day. Change CURRENT_DAY as you go.
const CURRENT_DAY = 30;
document.getElementById("day").textContent = CURRENT_DAY;
const dots = document.getElementById("dots");
for (let d = 1; d <= 30; d++) {
  const s = document.createElement("span");
  if (d <= CURRENT_DAY) s.className = "on";
  dots.appendChild(s);
}
