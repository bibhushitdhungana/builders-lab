// All the inputs we read from
const $ = (id) => document.getElementById(id);
let tipPercent = 0;
let people = 2;

function money(n) {
  const cur = $("currency").value;
  return cur + " " + n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

// Recalculate every time anything changes
function calculate() {
  const bill = parseFloat($("bill").value) || 0;
  const tip = bill * tipPercent / 100;
  const total = bill + tip;
  let each = total / people;
  if ($("roundUp").checked) each = Math.ceil(each);

  $("tipOut").textContent = money(tip);
  $("totalOut").textContent = money(total);
  $("eachOut").textContent = money(each);
  return { bill, tip, total, each };
}

// Tip buttons
document.querySelectorAll("#tips button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tips button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    $("customTip").value = "";
    tipPercent = Number(btn.dataset.tip);
    calculate();
  });
});
$("customTip").addEventListener("input", () => {
  document.querySelectorAll("#tips button").forEach((b) => b.classList.remove("active"));
  tipPercent = parseFloat($("customTip").value) || 0;
  calculate();
});

// People counter
$("plus").addEventListener("click", () => { people++; $("people").textContent = people; calculate(); });
$("minus").addEventListener("click", () => { if (people > 1) people--; $("people").textContent = people; calculate(); });

["bill", "currency", "roundUp"].forEach((id) => $(id).addEventListener("input", calculate));

// Copy a ready-to-send message
$("copy").addEventListener("click", async () => {
  const r = calculate();
  const text = `Bill: ${money(r.bill)} + tip ${money(r.tip)} = ${money(r.total)}\n` +
               `Split ${people} ways → ${money(r.each)} each 💸`;
  try {
    await navigator.clipboard.writeText(text);
    $("copied").textContent = "Copied! Paste it in the group chat.";
  } catch {
    $("copied").textContent = text;
  }
});

calculate();
