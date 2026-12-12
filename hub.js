// Draws one card per build. Each part is wrapped in try/catch so one broken piece can't blank the page.
const grid = document.getElementById("grid");
let filter = "All", query = "";

// Light / dark switch (remembered)
const root = document.documentElement, themeBtn = document.getElementById("theme");
function applyTheme(t) { root.classList.toggle("light", t === "light"); themeBtn.textContent = t === "light" ? "🌙" : "☀️"; }
applyTheme(localStorage.getItem("hub-theme") || "dark");
themeBtn.onclick = () => { const t = root.classList.contains("light") ? "dark" : "light"; localStorage.setItem("hub-theme", t); applyTheme(t); };

// Progress
const shipped = PROJECTS.filter(p => p.done && p.day > 0).length;
document.getElementById("done-count").textContent = shipped;
setTimeout(() => document.getElementById("bar-fill").style.width = (shipped / 30) * 100 + "%", 50);

// Filters
const types = ["All", ...new Set(PROJECTS.map(p => p.type))];
const fbox = document.getElementById("filters");
types.forEach(t => {
  const b = document.createElement("button"); b.textContent = t; if (t === filter) b.className = "active";
  b.onclick = () => { filter = t; fbox.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === b)); render(); };
  fbox.appendChild(b);
});
document.getElementById("search").addEventListener("input", e => { query = e.target.value.toLowerCase(); render(); });

function render() {
  grid.innerHTML = "";
  const list = PROJECTS.filter(p => (filter === "All" || p.type === filter) &&
    (p.title + " " + p.desc + " " + p.type).toLowerCase().includes(query));
  list.forEach(p => {
    try {
      const card = document.createElement(p.done ? "a" : "div");
      card.className = "card" + (p.done ? "" : " upcoming");
      if (p.done) card.href = p.folder + "/";
      card.innerHTML = `<span class="day">Day ${p.day}</span><h2></h2><p></p><span class="tag">${p.done ? p.type : "Coming soon"}</span>`;
      card.querySelector("h2").textContent = p.title;
      card.querySelector("p").textContent = p.desc;
      grid.appendChild(card);
    } catch (err) { console.error("Skipped a broken entry:", p, err); }
  });
  if (!list.length) grid.innerHTML = `<p class="empty">No builds match that search.</p>`;
}
render();

// Live strip: data from the Day 19 and Day 20 automations. If they fail, the strip just stays hidden.
(async () => {
  const live = document.getElementById("live"), bits = [];
  try {
    const d = await (await fetch("days/day-19/digest.json?" + Date.now())).json();
    if (d.weather) bits.push(`<a href="days/day-19/">🌤️ Kathmandu ${Math.round(d.weather.now)}°C</a>`);
    if (d.news && d.news[0]) bits.push(`<a href="days/day-19/">📰 ${d.news.length} tech stories today</a>`);
  } catch (e) {}
  try {
    const h = await (await fetch("days/day-20/history.json?" + Date.now())).json();
    const last = h[h.length - 1];
    if (last && last.usd_npr) bits.push(`<a href="days/day-20/">💵 $1 = Rs ${last.usd_npr.toFixed(2)}</a>`);
    if (last && last.btc_usd) bits.push(`<a href="days/day-20/">₿ $${Math.round(last.btc_usd).toLocaleString()}</a>`);
  } catch (e) {}
  if (bits.length) { live.innerHTML = bits.join(""); live.hidden = false; }
})();
