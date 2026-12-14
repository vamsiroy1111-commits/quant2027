const appState = {
  proSubscribed: false,
  mockLabel: "",
  sections: [],
  secIdx: 0,
  qIdx: 0,
  picks: {},
  secTimersLeft: [],
  intervalId: null
};

const screenHome = document.getElementById("screenHome");
const screenExam = document.getElementById("screenExam");
const selectorPanel = document.getElementById("selectorPanel");
const selectorTitle = document.getElementById("selectorTitle");
const selectorGrid = document.getElementById("selectorGrid");
const sectionSwitchBar = document.getElementById("sectionSwitchBar");
const diPanel = document.getElementById("diPanel");
const questionPanel = document.getElementById("questionPanel");
const summaryPanel = document.getElementById("summaryPanel");
const examControls = document.getElementById("examControls");
const examTitleText = document.getElementById("examTitleText");
const examCountText = document.getElementById("examCountText");
const examTimerText = document.getElementById("examTimerText");
const prevQuestionBtn = document.getElementById("prevQuestionBtn");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const nextSectionBtn = document.getElementById("nextSectionBtn");
const submitExamBtn = document.getElementById("submitExamBtn");
const proModal = document.getElementById("proModal");
const planStatusBadge = document.getElementById("planStatusBadge");

function isSetLocked(setNumber, freeCount) {
  if (appState.proSubscribed) return false;
  return setNumber > freeCount;
}

function showSetChooser(opts) {
  selectorTitle.textContent = opts.title;
  selectorGrid.innerHTML = "";

  for (let i = 0; i < opts.totalSets; i++) {
    const setNum = i + 1;
    const locked = isSetLocked(setNum, opts.freeCount);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = locked ? "set-item-btn pro-locked" : "set-item-btn";
    if (opts.freeCount > 0 && setNum === 1 && !appState.proSubscribed) {
      btn.textContent = "Set 1 (Free)";
    } else if (locked) {
      btn.textContent = "Set " + setNum + " (Pro)";
    } else {
      btn.textContent = "Set " + setNum;
    }

    btn.addEventListener("click", () => {
      if (locked) {
        proModal.classList.remove("hidden");
        return;
      }
      selectorPanel.classList.add("hidden");
      opts.onPick(i);
    });
    selectorGrid.appendChild(btn);
  }

  selectorPanel.classList.remove("hidden");
  selectorPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getSectionalSet(key, idx) {
  if (key === "speedmath" && Array.isArray(window.SPEEDMATH_SETS)) return window.SPEEDMATH_SETS[idx] || null;
  if (key === "numberseries" && Array.isArray(window.NUMBERSERIES_SETS)) return window.NUMBERSERIES_SETS[idx] || null;
  if (key === "arithmetic" && Array.isArray(window.ARITHMETIC_SETS)) return window.ARITHMETIC_SETS[idx] || null;
  if (key === "di" && Array.isArray(window.DI_SETS)) return window.DI_SETS[idx] || null;
  return null;
}

function drawDiBlock(ctx) {
  if (!ctx) {
    diPanel.classList.add("hidden");
    diPanel.innerHTML = "";
    return;
  }
  let tableHtml = "";
  if (Array.isArray(ctx.headers) && Array.isArray(ctx.rows)) {
    const ths = ctx.headers.map((h) => "<th>" + h + "</th>").join("");
    const trs = ctx.rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("");
    tableHtml = "<table class=\"di-grid-table\"><thead><tr>" + ths + "</tr></thead><tbody>" + trs + "</tbody></table>";
  }
  diPanel.innerHTML =
    "<div class=\"di-heading\">" + ctx.chartType + " - " + ctx.title + "</div>" +
    "<div class=\"di-desc\">" + ctx.description + "</div>" +
    tableHtml;
  diPanel.classList.remove("hidden");
}

function startMultiSectionSession(label, sections) {
  if (!Array.isArray(sections) || sections.length === 0) {
    alert("Sections unavailable.");
    return;
  }
  for (let s = 0; s < sections.length; s++) {
    if (!Array.isArray(sections[s].questions) || sections[s].questions.length === 0) {
      alert("Questions unavailable in " + sections[s].name + ".");
      return;
    }
  }

  appState.mockLabel = label;
  appState.sections = sections;
  appState.secIdx = 0;
  appState.qIdx = 0;
  appState.picks = {};
  appState.secTimersLeft = sections.map((sec) => (sec.minutes || 10) * 60);

  screenHome.classList.add("hidden");
  screenExam.classList.remove("hidden");
  summaryPanel.classList.add("hidden");
  questionPanel.classList.remove("hidden");
  examControls.classList.remove("hidden");

  if (sections.length > 1) {
    sectionSwitchBar.classList.remove("hidden");
  } else {
    sectionSwitchBar.classList.add("hidden");
  }

  runSectionTimer();
  renderCurrentView();
}

function renderSectionPills() {
  if (appState.sections.length <= 1) return;
  sectionSwitchBar.innerHTML = appState.sections
    .map((sec, i) => {
      const cls = i === appState.secIdx ? "sec-pill active-sec" : "sec-pill";
      return "<span class=\"" + cls + "\">" + (i + 1) + ". " + sec.name + "</span>";
    })
    .join("");
}

function runSectionTimer() {
  clearInterval(appState.intervalId);
  paintSectionTimer();
  appState.intervalId = setInterval(() => {
    const curSec = appState.secIdx;
    appState.secTimersLeft[curSec] -= 1;
    paintSectionTimer();

    if (appState.secTimersLeft[curSec] <= 0) {
      if (curSec < appState.sections.length - 1) {
        appState.secIdx += 1;
        appState.qIdx = 0;
        renderCurrentView();
      } else {
        clearInterval(appState.intervalId);
        finishMultiSectionExam();
      }
    }
  }, 1000);
}

function paintSectionTimer() {
  const secVal = Math.max(0, appState.secTimersLeft[appState.secIdx] || 0);
  const mm = String(Math.floor(secVal / 60)).padStart(2, "0");
  const ss = String(secVal % 60).padStart(2, "0");
  examTimerText.textContent = mm + ":" + ss;
}

function renderCurrentView() {
  const curSection = appState.sections[appState.secIdx];
  const item = curSection.questions[appState.qIdx];
  const key = appState.secIdx + "_" + appState.qIdx;
  const chosen = appState.picks[key];

  renderSectionPills();
  paintSectionTimer();

  examTitleText.textContent = appState.mockLabel + " · " + curSection.name;
  examCountText.textContent = "Q " + (appState.qIdx + 1) + " / " + curSection.questions.length;

  drawDiBlock(item.diContext || curSection.diContext || null);

  const optsHtml = item.options
    .map((op, k) => {
      const cls = chosen === k ? "opt-choice chosen" : "opt-choice";
      return "<button type=\"button\" class=\"" + cls + "\" data-k=\"" + k + "\">" + op + "</button>";
    })
    .join("");

  questionPanel.innerHTML =
    "<div class=\"q-stem\">" + (appState.qIdx + 1) + ". " + item.q + "</div>" +
    "<div>" + optsHtml + "</div>";

  questionPanel.querySelectorAll(".opt-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.picks[key] = Number(btn.dataset.k);
      renderCurrentView();
    });
  });

  prevQuestionBtn.disabled = appState.qIdx === 0;
  const isLastQ = appState.qIdx === curSection.questions.length - 1;
  const isLastSec = appState.secIdx === appState.sections.length - 1;

  nextQuestionBtn.classList.toggle("hidden", isLastQ);
  nextSectionBtn.classList.toggle("hidden", !isLastQ || isLastSec);
  submitExamBtn.classList.toggle("hidden", !isLastQ || !isLastSec);
}

function finishMultiSectionExam() {
  clearInterval(appState.intervalId);
  let totalScore = 0;
  let maxMarks = 0;
  let rightCount = 0;
  let wrongCount = 0;
  const breakdown = [];

  for (let s = 0; s < appState.sections.length; s++) {
    const sec = appState.sections[s];
    const perQMarks = sec.marksPerQuestion || 1;
    let secMarks = 0;
    const secMax = sec.questions.length * perQMarks;
    maxMarks += secMax;

    for (let q = 0; q < sec.questions.length; q++) {
      const item = sec.questions[q];
      const userPick = appState.picks[s + "_" + q];
      if (userPick === undefined) continue;
      if (userPick === item.ans) {
        rightCount += 1;
        secMarks += perQMarks;
      } else {
        wrongCount += 1;
        secMarks -= 0.25;
      }
    }

    totalScore += secMarks;
    breakdown.push("<div><strong>" + sec.name + ":</strong> " + secMarks.toFixed(2) + " / " + secMax.toFixed(2) + "</div>");
  }

  questionPanel.classList.add("hidden");
  diPanel.classList.add("hidden");
  examControls.classList.add("hidden");
  sectionSwitchBar.classList.add("hidden");
  summaryPanel.classList.remove("hidden");

  summaryPanel.innerHTML =
    "<h3>" + appState.mockLabel + " - Net Score: " + totalScore.toFixed(2) + " / " + maxMarks.toFixed(2) + "</h3>" +
    "<div style=\"margin-top:8px;font-size:0.86rem;\">Right: " + rightCount + " | Wrong: " + wrongCount + " (-0.25 each)</div>" +
    "<div style=\"margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;\">" + breakdown.join("") + "</div>";
}

document.querySelectorAll("[data-section]").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.section;
    const titles = {
      speedmath: "Speed Math (10 Sets)",
      numberseries: "Number Series (10 Sets)",
      arithmetic: "Arithmetic (10 Sets)",
      di: "Data Interpretation (10 Sets)"
    };
    showSetChooser({
      title: titles[key],
      totalSets: 10,
      freeCount: 10,
      onPick: (i) => {
        const pack = getSectionalSet(key, i);
        startMultiSectionSession(titles[key].split(" (")[0] + " - Set " + (i + 1), [
          {
            name: titles[key].split(" (")[0],
            minutes: key === "di" ? 6 : 8,
            marksPerQuestion: 1,
            diContext: key === "di" && pack ? pack.context : null,
            questions: pack ? pack.questions : []
          }
        ]);
      }
    });
  });
});

function openPrelimsMock(idx) {
  const m = Array.isArray(window.PRELIMS_MOCK_SETS) ? window.PRELIMS_MOCK_SETS[idx] : null;
  if (!m) {
    alert("Prelims mock data unavailable.");
    return;
  }
  startMultiSectionSession("Prelims Mock " + (idx + 1), [
    { name: "Reasoning", minutes: 25, marksPerQuestion: 1, questions: m.reasoning },
    { name: "Quant", minutes: 20, marksPerQuestion: 1, questions: m.quant }
  ]);
}

function openMainsMock(idx) {
  const m = Array.isArray(window.MAINS_MOCK_SETS) ? window.MAINS_MOCK_SETS[idx] : null;
  if (!m) {
    alert("Mains mock data unavailable.");
    return;
  }
  startMultiSectionSession("Mains Mock " + (idx + 1), [
    { name: "Reasoning", minutes: 35, marksPerQuestion: 1.25, questions: m.reasoning },
    { name: "Quant", minutes: 45, marksPerQuestion: 1.25, questions: m.quant },
    { name: "General Awareness", minutes: 20, marksPerQuestion: 1, questions: m.ga },
    { name: "English", minutes: 30, marksPerQuestion: 1, questions: m.english },
    { name: "Computer Knowledge", minutes: 20, marksPerQuestion: 0.5, questions: m.computer }
  ]);
}

document.querySelectorAll("[data-mock-type]").forEach((card) => {
  card.addEventListener("click", () => {
    const isPrelims = card.dataset.mockType === "prelims";
    showSetChooser({
      title: isPrelims ? "Prelims Mock Tests (15 Sets)" : "Mains Mock Tests (10 Sets)",
      totalSets: isPrelims ? 15 : 10,
      freeCount: 1,
      onPick: (i) => (isPrelims ? openPrelimsMock(i) : openMainsMock(i))
    });
  });
});

document.getElementById("quickFreePrelims").addEventListener("click", () => openPrelimsMock(0));
document.getElementById("quickFreeMains").addEventListener("click", () => openMainsMock(0));

document.getElementById("closeSelectorPanel").addEventListener("click", () => selectorPanel.classList.add("hidden"));
document.getElementById("openProModal").addEventListener("click", () => proModal.classList.remove("hidden"));
document.getElementById("cancelProBtn").addEventListener("click", () => proModal.classList.add("hidden"));

document.getElementById("confirmProBtn").addEventListener("click", () => {
  appState.proSubscribed = true;
  planStatusBadge.textContent = "PRO SUBSCRIBED";
  planStatusBadge.classList.add("active-pro");
  proModal.classList.add("hidden");
  alert("Pro subscribed! All 15 Prelims Mocks and 10 Mains Mocks are unlocked.");
});

document.getElementById("exitExamBtn").addEventListener("click", () => {
  clearInterval(appState.intervalId);
  screenExam.classList.add("hidden");
  screenHome.classList.remove("hidden");
});

prevQuestionBtn.addEventListener("click", () => {
  if (appState.qIdx > 0) {
    appState.qIdx -= 1;
    renderCurrentView();
  }
});

nextQuestionBtn.addEventListener("click", () => {
  const curLen = appState.sections[appState.secIdx].questions.length;
  if (appState.qIdx < curLen - 1) {
    appState.qIdx += 1;
    renderCurrentView();
  }
});

nextSectionBtn.addEventListener("click", () => {
  if (appState.secIdx < appState.sections.length - 1) {
    appState.secIdx += 1;
    appState.qIdx = 0;
    renderCurrentView();
  }
});

submitExamBtn.addEventListener("click", finishMultiSectionExam);
