window.SPEEDMATH_SETS = (function () {
  const sets = [];
  let qId = 1;
  for (let s = 0; s < 10; s++) {
    const questions = [];
    for (let q = 0; q < 10; q++) {
      const a = 150 + qId * 13;
      const b = 90 + qId * 9;
      const c = 35 + qId * 4;
      const ansVal = a + b - c;
      questions.push({
        q: "[SM#" + qId + "] Set " + (s + 1) + " Q" + (q + 1) + ": " + a + " + " + b + " - " + c + " = ?",
        options: [String(ansVal - 10), String(ansVal), String(ansVal + 10), String(ansVal + 20)],
        ans: 1,
        shortcut: (a + b) + " - " + c + " = " + ansVal + ".",
        traditional: "Add " + a + " + " + b + " = " + (a + b) + ", then subtract " + c + " = " + ansVal + "."
      });
      qId += 1;
    }
    sets.push({ setNumber: s + 1, questions: questions });
  }
  return sets;
})();
