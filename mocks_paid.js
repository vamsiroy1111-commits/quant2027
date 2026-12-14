window.PRELIMS_MOCK_SETS = (function () {
  const mocks = [];
  let uid = 1;

  function makeMissingSeriesQ(idx, m) {
    const step = 3 + (m % 4) + (idx % 3);
    const start = 10 + m * 5 + idx * 2;
    const t1 = start;
    const t2 = t1 + step;
    const t3 = t2 + step * 2;
    const t4 = t3 + step * 3;
    const ansVal = t4 + step * 4;
    return {
      q: "[P-NS#" + (uid++) + "] Missing Series: " + t1 + ", " + t2 + ", " + t3 + ", " + t4 + ", ?",
      options: [String(ansVal - step), String(ansVal), String(ansVal + step), String(ansVal + step * 2)],
      ans: 1,
      shortcut: "Diffs are +" + step + ", +" + (step * 2) + ", +" + (step * 3) + ", next +" + (step * 4) + " -> " + ansVal + ".",
      traditional: "Add " + (step * 4) + " to " + t4 + " = " + ansVal + "."
    };
  }

  function makeWrongSeriesQ(idx, m) {
    const step = 4 + (m % 3) + idx;
    const t1 = 12 + m * 4 + idx;
    const t2 = t1 + step;
    const t3 = t2 + step * 2;
    const wrongT4 = t3 + step * 3 + 5;
    const t5 = (t3 + step * 3) + step * 4;
    return {
      q: "[P-WS#" + (uid++) + "] Find the wrong number in series: " + t1 + ", " + t2 + ", " + t3 + ", " + wrongT4 + ", " + t5,
      options: [String(t2), String(t3), String(wrongT4), String(t5)],
      ans: 2,
      shortcut: "Expected 4th term is " + (t3 + step * 3) + ", so " + wrongT4 + " is wrong.",
      traditional: "Check step increments +" + step + ", +" + (step * 2) + ", +" + (step * 3) + ", +" + (step * 4) + "."
    };
  }

  function makeArithmeticQ(idx, m) {
    const pct = 10 + ((idx + m) % 5) * 5;
    const amt = 400 + (uid++) * 20;
    const ansVal = (amt * pct) / 100;
    return {
      q: "[P-AR#" + uid + "] Find " + pct + "% of Rs." + amt + ".",
      options: [String(ansVal - 10), String(ansVal), String(ansVal + 10), String(ansVal + 20)],
      ans: 1,
      shortcut: pct + "% of " + amt + " = " + ansVal + ".",
      traditional: "(" + pct + " / 100) x " + amt + " = " + ansVal + "."
    };
  }

  function makeSimplificationQ(idx, m) {
    const a = 120 + (uid++) * 11;
    const b = 80 + idx * 9 + m * 6;
    const c = 25 + idx * 3;
    const ansVal = a + b - c;
    return {
      q: "[P-SM#" + uid + "] Simplify: " + a + " + " + b + " - " + c + " = ?",
      options: [String(ansVal - 8), String(ansVal), String(ansVal + 8), String(ansVal + 16)],
      ans: 1,
      shortcut: (a + b) + " - " + c + " = " + ansVal + ".",
      traditional: "Add " + a + " and " + b + " first, then subtract " + c + " = " + ansVal + "."
    };
  }

  function makeDiBlock(m, blockNo) {
    const base = 20 + m * 4 + blockNo * 10;
    const ctx = {
      chartType: blockNo === 1 ? "Table Data" : "Bar Graph",
      title: "Prelims Mock " + (m + 1) + " - DI Set " + blockNo,
      description: "Day A: " + base + ", Day B: " + (base + 10) + ", Day C: " + (base + 20),
      headers: ["Item", "Day A", "Day B", "Day C"],
      rows: [["Units", String(base), String(base + 10), String(base + 20)]]
    };
    const sum3 = base * 3 + 30;
    return [
      {
        diContext: ctx,
        q: "[P-DI#" + (uid++) + "] Total units across Day A, Day B, and Day C:",
        options: [String(sum3 - 10), String(sum3), String(sum3 + 10), String(sum3 + 20)],
        ans: 1,
        shortcut: "3 x " + (base + 10) + " = " + sum3 + ".",
        traditional: base + " + " + (base + 10) + " + " + (base + 20) + " = " + sum3 + "."
      },
      {
        diContext: ctx,
        q: "[P-DI#" + (uid++) + "] Difference between Day C and Day A units:",
        options: ["10", "15", "20", "25"],
        ans: 2,
        shortcut: "(" + (base + 20) + ") - " + base + " = 20.",
        traditional: "Subtract Day A from Day C = 20."
      },
      {
        diContext: ctx,
        q: "[P-DI#" + (uid++) + "] Average units across the 3 days:",
        options: [String(base + 5), String(base + 10), String(base + 15), String(base + 20)],
        ans: 1,
        shortcut: "Middle value = " + (base + 10) + ".",
        traditional: sum3 + " / 3 = " + (base + 10) + "."
      },
      {
        diContext: ctx,
        q: "[P-DI#" + (uid++) + "] Day A units are what % of Day C units?",
        options: [
          ((base / (base + 20)) * 100 - 5).toFixed(1) + "%",
          ((base / (base + 20)) * 100).toFixed(1) + "%",
          ((base / (base + 20)) * 100 + 5).toFixed(1) + "%",
          "90.0%"
        ],
        ans: 1,
        shortcut: base + " / " + (base + 20) + " as %.",
        traditional: "(" + base + " / " + (base + 20) + ") x 100."
      },
      {
        diContext: ctx,
        q: "[P-DI#" + (uid++) + "] If Day B increases by 10 units, new Day B is:",
        options: [String(base + 15), String(base + 20), String(base + 25), String(base + 30)],
        ans: 1,
        shortcut: (base + 10) + " + 10 = " + (base + 20) + ".",
        traditional: "Add 10 to Day B value (" + (base + 10) + ") = " + (base + 20) + "."
      }
    ];
  }

  for (let m = 0; m < 15; m++) {
    const reasoning = [];
    for (let r = 0; r < 40; r++) {
      const codeNum = m * 40 + r + 1;
      reasoning.push({
        q: "[P-RE#" + codeNum + "] Mock " + (m + 1) + " Reasoning Q" + (r + 1) + ": If CODE=" + (100 + codeNum) + ", find next code value.",
        options: [String(99 + codeNum), String(101 + codeNum), String(102 + codeNum), String(105 + codeNum)],
        ans: 1,
        shortcut: "Pattern increments by +1 -> " + (101 + codeNum) + ".",
        traditional: "Add 1 to " + (100 + codeNum) + " = " + (101 + codeNum) + "."
      });
    }

    const quant = [];
    const isEvenMock = (m + 1) % 2 === 0;
    for (let ns = 0; ns < 5; ns++) {
      quant.push(isEvenMock ? makeWrongSeriesQ(ns, m) : makeMissingSeriesQ(ns, m));
    }
    for (let ar = 0; ar < 10; ar++) {
      quant.push(makeArithmeticQ(ar, m));
    }
    quant.push.apply(quant, makeDiBlock(m, 1));
    quant.push.apply(quant, makeDiBlock(m, 2));
    for (let sm = 0; sm < 15; sm++) {
      quant.push(makeSimplificationQ(sm, m));
    }

    mocks.push({
      mockNumber: m + 1,
      reasoning: reasoning,
      quant: quant
    });
  }

  return mocks;
})();

window.MAINS_MOCK_SETS = (function () {
  const mocks = [];
  let mUid = 1;

  function buildSection(prefix, secName, count, mIdx) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const id = mUid++;
      const val = 200 + id * 3;
      arr.push({
        q: "[" + prefix + "#" + id + "] Mains Mock " + (mIdx + 1) + " (" + secName + ") Q" + (i + 1) + ": Evaluate " + val + " + 25.",
        options: [String(val + 15), String(val + 25), String(val + 35), String(val + 45)],
        ans: 1,
        shortcut: val + " + 25 = " + (val + 25) + ".",
        traditional: "Add 25 to " + val + " = " + (val + 25) + "."
      });
    }
    return arr;
  }

  for (let m = 0; m < 10; m++) {
    mocks.push({
      mockNumber: m + 1,
      quant: buildSection("M-QN", "Quant", 40, m),
      reasoning: buildSection("M-RS", "Reasoning", 40, m),
      ga: buildSection("M-GA", "General Awareness", 40, m),
      english: buildSection("M-EN", "English", 40, m),
      computer: buildSection("M-CP", "Computer Knowledge", 40, m)
    });
  }

  return mocks;
})();
