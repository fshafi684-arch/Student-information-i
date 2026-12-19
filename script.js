let s = [];

function add() {
  let v = +g.value, w = +cr.value || 1;
  if (!c.value || isNaN(v) || v < 0 || v > 4) return;
  s.push({ c: c.value, w, v });
  let avg = s.reduce((a, b) => a + b.v * b.w, 0) / s.reduce((a, b) => a + b.w, 0);
  list.innerHTML = s.map(x => `<li>${x.c} (${x.w} cr): ${x.v}</li>`).join("");
  out.textContent = `${avg >= 2 ? "Congrats" : "Fail"} ${n.value}! CGPA: ${avg.toFixed(2)}`;
}

function clr() {
  s = [];
  c.value = "";
  cr.value = "";
  g.value = "";
  list.innerHTML = "";
  out.textContent = "";
}
