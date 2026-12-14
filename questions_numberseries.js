window.NUMBERSERIES_SETS = (function () {
  const sets = [];
  let qId = 1;
  for (let s = 0; s < 10; s++) {
    const questions = [];
    for (let q = 0; q < 10; q++) {
      const start = 10 + s * 4 + q;
      const step = 3 + (s % 5) + (q % 3);
      const t1 = start;
      const t2 = t1 + step;
      const t3 = t2 + step * 2;
      const t4 = t3 + step * 3;
      const t5 = t4 + step * 4;
      const ansVal = t5 + step * 5;
      questions.push({
        q: "[NS#" + qId + "] Set " + (s + 1) + " Q" + (q + 1) + ": " + t1 + ", " + t2 + ", " + t3 + ", " + t4 + ", " + t5 + ", ?",
        options: [String(ansVal - step), String(ansVal), String(ansVal + step), String(ansVal + step * 2)],
        ans: 1,
        shortcut: "Step +" + (step * 5) + " on " + t5 + " -> " + ansVal + ".",
        traditional: "Differences increase by " + step + "x; add " + (step * 5) + " to " + t5 + " = " + ansVal + "."
      });
      qId += 1;
    }
    sets.push({ setNumber: s + 1, questions: questions });
  }
  return sets;
})();
