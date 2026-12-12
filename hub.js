// Draws one card per build. Wrapped in try/catch so one bad entry can't blank the page.
const grid = document.getElementById("grid");
let done = 0;

PROJECTS.forEach((p) => {
  try {
    const card = document.createElement(p.done ? "a" : "div");
    card.className = "card" + (p.done ? "" : " upcoming");
    if (p.done) card.href = p.folder + "/";
    card.innerHTML = `
      <span class="day">Day ${p.day}</span>
      <h2>${p.title}</h2>
      <p>${p.desc}</p>
      <span class="tag">${p.done ? p.type : "Coming soon"}</span>`;
    grid.appendChild(card);
    if (p.done && p.day > 0) done++;
  } catch (err) {
    console.error("Skipped a broken entry:", p, err);
  }
});

document.getElementById("done-count").textContent = done;
document.getElementById("bar-fill").style.width = (done / 30) * 100 + "%";
