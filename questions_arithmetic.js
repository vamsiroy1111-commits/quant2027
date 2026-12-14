window.ARITHMETIC_SETS = (function () {
  const models = [
    function (id, s, q) {
      const pct = 10 + ((id + q) % 5) * 5;
      const val = 300 + id * 25;
      const ansVal = (val * pct) / 100;
      return {
        q: "[AR#" + id + "] Find " + pct + "% of Rs." + val + ".",
        options: [String(ansVal - 15), String(ansVal), String(ansVal + 15), String(ansVal + 30)],
        ans: 1,
        shortcut: pct + "% of " + val + " = " + ansVal + ".",
        traditional: "(" + pct + " / 100) x " + val + " = " + ansVal + "."
      };
    },
    function (id, s, q) {
      const r1 = 2 + (q % 4);
      const r2 = 4 + (s % 4);
      const unit = 10 + id;
      const ansVal = r1 * unit;
      return {
        q: "[AR#" + id + "] Ratio is " + r1 + ":" + r2 + " and 1 unit = " + unit + ". Find first term.",
        options: [String(ansVal - unit), String(ansVal), String(ansVal + unit), String(ansVal + unit * 2)],
        ans: 1,
        shortcut: r1 + " x " + unit + " = " + ansVal + ".",
        traditional: "Multiply first ratio share " + r1 + " by " + unit + " = " + ansVal + "."
      };
    },
    function (id, s, q) {
      const cp = 250 + id * 20;
      const gain = 10 + (q % 4) * 5;
      const sp = cp + (cp * gain) / 100;
      return {
        q: "[AR#" + id + "] CP = Rs." + cp + ", Profit = " + gain + "%. Find SP.",
        options: [String(sp - 20), String(sp), String(sp + 20), String(sp + 40)],
        ans: 1,
        shortcut: "Profit = " + (sp - cp) + "; SP = " + sp + ".",
        traditional: "SP = CP + (Profit% of CP) = " + sp + "."
      };
    },
    function (id, s, q) {
      const d1 = 12 + (q % 4) * 4;
      const d2 = 16 + (s % 3) * 4;
      const days = ((d1 * d2) / (d1 + d2)).toFixed(1);
      return {
        q: "[AR#" + id + "] A takes " + d1 + " days and B takes " + d2 + " days. Approx days together?",
        options: [String((Number(days) - 1.1).toFixed(1)), days, String((Number(days) + 1.3).toFixed(1)), String((Number(days) + 2.4).toFixed(1))],
        ans: 1,
        shortcut: "(" + d1 + " x " + d2 + ") / (" + d1 + " + " + d2 + ") = " + days + ".",
        traditional: "1-day work = 1/" + d1 + " + 1/" + d2 + " -> " + days + " days."
      };
    },
    function (id, s, q) {
      const p = 1000 + id * 150;
      const r = 5 + (q % 4);
      const t = 2 + (s % 3);
      const si = (p * r * t) / 100;
      return {
        q: "[AR#" + id + "] SI on Rs." + p + " at " + r + "% p.a. for " + t + " years:",
        options: [String(si - 50), String(si), String(si + 50), String(si + 100)],
        ans: 1,
        shortcut: (r * t) + "% of " + p + " = " + si + ".",
        traditional: "SI = (" + p + " x " + r + " x " + t + ") / 100 = " + si + "."
      };
    }
  ];

  const sets = [];
  let qId = 1;
  for (let s = 0; s < 10; s++) {
    const questions = [];
    for (let q = 0; q < 10; q++) {
      questions.push(models[q % models.length](qId, s, q));
      qId += 1;
    }
    sets.push({ setNumber: s + 1, questions: questions });
  }
  return sets;
})();
