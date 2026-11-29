(() => {
  const questions = [...window.Q_PANCASILA, ...window.Q_EXTRA_PANCASILA, ...window.Q_BAHASA, ...window.Q_EXTRA_BAHASA, ...window.Q_PABP, ...window.Q_EXTRA_PABP];
  const subjectNames = { pancasila: "Pendidikan Pancasila", bahasa: "Bahasa Indonesia", pabp: "PABP" };
  const subjectCounts = { pancasila: 80, bahasa: 80, pabp: 80 };
  const storeKey = "ruang-belajar-xi-v1";
  const emptyState = { answers: {}, kisiDone: {} };
  let state = loadState();
  let activeView = "home";
  let activeKisi = "pancasila";
  let activeMaterial = 0;
  let quizSubject = "pancasila";
  let quizMode = "practice";
  let sessionQuestions = questions.filter(question => question.subject === quizSubject);
  let currentIndex = 0;
  let quizFinished = false;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || "{}");
      return { ...emptyState, ...saved, answers: saved.answers || {}, kisiDone: saved.kisiDone || {} };
    } catch { return structuredClone(emptyState); }
  }

  function saveState(message = "Tersimpan di perangkat ini.") {
    try {
      localStorage.setItem(storeKey, JSON.stringify(state));
      updateHomeProgress();
      const text = document.getElementById("header-progress-text");
      if (text) text.textContent = message;
      showToast(message);
    } catch {
      const text = document.getElementById("header-progress-text");
      if (text) text.textContent = "Penyimpanan browser penuh. Hapus data situs untuk mencoba lagi.";
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 2200);
  }

  function showView(view) {
    activeView = view;
    document.querySelectorAll("[data-screen]").forEach(screen => {
      const isActive = screen.dataset.screen === view;
      screen.hidden = !isActive;
      screen.classList.toggle("is-active", isActive);
    });
    document.querySelectorAll(".nav-link[data-view]").forEach(button => {
      const isActive = button.dataset.view === view;
      button.classList.toggle("is-active", isActive);
      if (isActive) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    if (view === "home") renderHome();
    if (view === "quiz") renderQuiz();
    if (view === "kisi") renderKisi();
    if (view === "materi") renderMaterials();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSubjectList() {
    showView("home");
    requestAnimationFrame(() => document.getElementById("subjects-title").scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function startQuiz(subject = "pancasila", mode = "practice", resume = false) {
    quizSubject = subject;
    quizMode = mode;
    sessionQuestions = questions.filter(question => question.subject === subject);
    quizFinished = false;
    const subjectSelect = document.getElementById("quiz-subject");
    const modeSelect = document.getElementById("quiz-mode");
    if (subjectSelect) subjectSelect.value = subject;
    if (modeSelect) modeSelect.value = mode;
    if (resume) {
      const next = sessionQuestions.findIndex(question => !hasAnswer(question));
      currentIndex = next >= 0 ? next : 0;
    } else currentIndex = 0;
    document.getElementById("quiz-results").hidden = true;
    showView("quiz");
  }

  function hasAnswer(question) {
    return Array.isArray(state.answers[question.id]?.selected) && state.answers[question.id].selected.length > 0;
  }

  function currentQuestion() { return sessionQuestions[currentIndex]; }

  function renderHome() {
    const answered = questions.filter(hasAnswer).length;
    document.getElementById("home-subject-list").innerHTML = Object.entries(subjectNames).map(([key, name]) => {
      const done = questions.filter(question => question.subject === key && hasAnswer(question)).length;
      const total = subjectCounts[key];
      return `<div class="subject-row">
        <div><h3>${escapeHTML(name)}</h3><small>${total} soal berbasis konteks</small></div>
        <div class="subject-progress"><span>${done}/${total}</span><div class="progress-track" aria-hidden="true"><span style="width:${done / total * 100}%"></span></div></div>
        <button class="button button-quiet" type="button" data-start-subject="${key}" data-resume="${done > 0}">${done > 0 ? "Lanjutkan" : "Latihan mapel"}</button>
      </div>`;
    }).join("");
    document.getElementById("header-progress-text").textContent = `Progres: ${answered} dijawab`;
  }

  function renderQuiz() {
    const results = document.getElementById("quiz-results");
    if (results.hidden === false) results.hidden = true;
    const total = sessionQuestions.length;
    const answered = sessionQuestions.filter(hasAnswer).length;
    document.getElementById("quiz-total-text").textContent = `${total} soal`;
    document.getElementById("quiz-answered-text").textContent = `${answered} dijawab`;
    document.getElementById("question-map-count").textContent = `${answered}/${total}`;
    const map = document.getElementById("question-map");
    map.innerHTML = sessionQuestions.map((question, index) => {
      const answer = state.answers[question.id];
      const classes = ["map-number"];
      if (index === currentIndex) classes.push("is-current");
      if (hasAnswer(question)) classes.push("is-answered");
      if (answer?.flagged) classes.push("is-flagged");
      return `<button type="button" class="${classes.join(" ")}" data-jump="${index}" aria-label="Buka soal ${index + 1}${hasAnswer(question) ? ", sudah dijawab" : ", belum dijawab"}${answer?.flagged ? ", ditandai untuk ditinjau" : ""}">${index + 1}</button>`;
    }).join("");

    if (!total) {
      document.getElementById("question-content").innerHTML = "<p class=empty-state>Tidak ada soal untuk filter ini.</p>";
      document.getElementById("answer-options").innerHTML = "";
      return;
    }
    if (currentIndex >= total) currentIndex = total - 1;
    const question = currentQuestion();
    const answer = state.answers[question.id] || { selected: [], submitted: false, flagged: false };
    document.getElementById("question-count").textContent = `Soal ${currentIndex + 1} dari ${total}`;
    document.getElementById("question-subject").textContent = subjectNames[question.subject];
    document.getElementById("question-level").textContent = question.level;
    document.getElementById("question-content").innerHTML = `
      <div class="question-topic">${escapeHTML(question.topic)}</div>
      <p class="stimulus">${escapeHTML(question.stimulus)}</p>
      <h2 class="question-prompt">${escapeHTML(question.prompt)}</h2>`;
    const feedback = document.getElementById("answer-feedback");
    if (quizMode === "practice" && answer.submitted) {
      const correct = isCorrect(question, answer.selected);
      feedback.hidden = false;
      feedback.className = `answer-feedback ${correct ? "is-correct" : "is-wrong"}`;
      feedback.innerHTML = `<strong>${correct ? "Jawabanmu tepat." : `Belum tepat. Kunci: ${answerLabels(question.answer)}.`}</strong><span>${escapeHTML(question.explanation)}</span>`;
    } else {
      feedback.hidden = true;
      feedback.innerHTML = "";
      feedback.className = "answer-feedback";
    }
    document.getElementById("answer-options").innerHTML = question.options.map((option, index) => {
      const selected = answer.selected.includes(index);
      const isLocked = quizMode === "practice" && answer.submitted;
      const classes = ["option-button"];
      if (selected) classes.push("is-selected");
      if (isLocked && question.answer.includes(index)) classes.push("is-correct");
      if (isLocked && selected && !question.answer.includes(index)) classes.push("is-wrong");
      return `<button type="button" class="${classes.join(" ")}" data-option="${index}" aria-pressed="${selected}" ${isLocked ? "disabled" : ""}>${escapeHTML(option)}</button>`;
    }).join("");
    const submit = document.getElementById("submit-answer");
    submit.disabled = !answer.selected.length || (quizMode === "practice" && answer.submitted);
    submit.textContent = quizMode === "practice" ? (answer.submitted ? "Jawaban diperiksa" : "Periksa jawaban") : (answer.saved ? "Tersimpan, bisa diubah" : "Simpan jawaban");
    document.getElementById("previous-question").disabled = currentIndex === 0;
    document.getElementById("next-question").disabled = currentIndex === total - 1;
    const flagButton = document.getElementById("mark-question");
    flagButton.textContent = answer.flagged ? "Hapus tanda tinjau" : "Tandai untuk ditinjau";
    flagButton.setAttribute("aria-pressed", String(!!answer.flagged));
  }

  function answerLabels(indices) { return indices.map(index => String.fromCharCode(65 + index)).join(" dan "); }

  function isCorrect(question, selected) {
    const actual = [...selected].sort((a,b) => a-b);
    const expected = [...question.answer].sort((a,b) => a-b);
    return actual.length === expected.length && actual.every((value, index) => value === expected[index]);
  }

  function updateAnswer(id, changes) {
    const before = state.answers[id] || { selected: [], submitted: false, flagged: false, saved: false };
    state.answers[id] = { ...before, ...changes };
    saveState();
  }

  function toggleOption(index) {
    const question = currentQuestion();
    const answer = state.answers[question.id] || { selected: [], submitted: false, flagged: false, saved: false };
    if (quizMode === "practice" && answer.submitted) return;
    let selected;
    if (question.type === "multiple") {
      selected = answer.selected.includes(index) ? answer.selected.filter(item => item !== index) : [...answer.selected, index];
    } else selected = [index];
    updateAnswer(question.id, { selected, saved: false });
    renderQuiz();
    document.querySelector(`[data-option="${index}"]`)?.focus();
  }

  function submitCurrent() {
    const question = currentQuestion();
    const answer = state.answers[question.id];
    if (!answer?.selected?.length) return;
    if (quizMode === "practice") updateAnswer(question.id, { submitted: true });
    else updateAnswer(question.id, { saved: true });
    renderQuiz();
  }

  function changeQuestion(delta) {
    currentIndex = Math.max(0, Math.min(sessionQuestions.length - 1, currentIndex + delta));
    renderQuiz();
    document.getElementById("question-count").scrollIntoView({ block: "nearest" });
  }

  function showResults() {
    quizFinished = true;
    const total = sessionQuestions.length;
    const answeredQuestions = sessionQuestions.filter(hasAnswer);
    const correctQuestions = answeredQuestions.filter(question => isCorrect(question, state.answers[question.id].selected));
    const missed = sessionQuestions.filter(question => !isCorrect(question, state.answers[question.id]?.selected || []));
    const percent = total ? Math.round(correctQuestions.length / total * 100) : 0;
    const panel = document.getElementById("quiz-results");
    panel.hidden = false;
    panel.innerHTML = `<div class="result-header"><div><h2>Hasil latihan</h2><p>${escapeHTML(subjectNames[quizSubject])} · ${quizMode === "exam" ? "Mode simulasi" : "Mode latihan"}</p></div><strong class="result-score">${percent}%</strong></div>
      <div class="result-breakdown"><span><strong>${correctQuestions.length}</strong> benar</span><span><strong>${answeredQuestions.length - correctQuestions.length}</strong> perlu ditinjau</span><span><strong>${total - answeredQuestions.length}</strong> belum dijawab</span></div>
      <div class="result-review"><h3>Soal untuk ditinjau</h3>${missed.length ? missed.map(question => `<div class="review-row"><h3>${escapeHTML(question.topic)} · ${escapeHTML(question.prompt)}</h3><p><strong>Kunci:</strong> ${answerLabels(question.answer)}.</p><p>${escapeHTML(question.explanation)}</p><button class="text-button" type="button" data-review-id="${question.id}">Buka soal</button></div>`).join("") : "<p>Semua jawaban tepat. Kerja bagus.</p>"}</div>`;
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restartQuiz() {
    if (!window.confirm("Hapus jawaban untuk bagian ini dan mulai dari awal?")) return;
    sessionQuestions.forEach(question => { delete state.answers[question.id]; });
    quizFinished = false;
    currentIndex = 0;
    saveState("Jawaban bagian ini dihapus.");
    document.getElementById("quiz-results").hidden = true;
    renderQuiz();
  }

  function updateHomeProgress() {
    if (activeView === "home") renderHome();
  }

  function setKisiSubject(subject) {
    activeKisi = subject;
    document.querySelectorAll("[data-kisi-subject]").forEach(button => {
      const active = button.dataset.kisiSubject === subject;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    renderKisi();
  }

  function kisiEntries() {
    if (activeKisi === "pancasila") {
      return window.KISI.pancasila.map(([number, group, title]) => ({ id: `pancasila-${number}`, number, group, title, detail: "Indikator pada kisi-kisi Pendidikan Pancasila kelas XI." }));
    }
    if (activeKisi === "bahasa") {
      let number = 0;
      return window.KISI.bahasa.flatMap(group => group.items.map(title => ({ id: `bahasa-${++number}`, number, group: group.group, title, detail: "Topik yang tercantum pada kisi-kisi Bahasa Indonesia." })));
    }
    return window.KISI.pabp.map(([number, group, title, detail]) => ({ id: `pabp-${number}`, number, group, title, detail }));
  }

  function renderKisi() {
    const search = document.getElementById("kisi-search").value.trim().toLocaleLowerCase("id");
    const notice = document.getElementById("kisi-notice");
    notice.hidden = activeKisi !== "bahasa";
    notice.textContent = "Catatan sumber: judul di dalam PDF menyebut ‘Kelas X 2026-27’, meskipun nama file menyebut Kelas XI. Materinya tentang teks prosedur dan teks resensi. Cocokkan tingkat kelasnya dengan guru.";
    const entries = kisiEntries();
    const doneCount = entries.filter(entry => state.kisiDone[entry.id]).length;
    document.getElementById("kisi-progress-text").textContent = `${doneCount} dari ${entries.length} indikator ditandai`;
    document.getElementById("kisi-progress-fill").style.width = `${entries.length ? doneCount / entries.length * 100 : 0}%`;
    const filtered = entries.filter(entry => `${entry.title} ${entry.detail} ${entry.group}`.toLocaleLowerCase("id").includes(search));
    if (!filtered.length) {
      document.getElementById("kisi-content").innerHTML = "<p class=empty-state>Tidak ada indikator yang cocok. Coba kata kunci lain.</p>";
      return;
    }
    const groups = new Map();
    filtered.forEach(entry => {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      groups.get(entry.group).push(entry);
    });
    document.getElementById("kisi-content").innerHTML = [...groups.entries()].map(([group, rows]) => `<section class="kisi-group"><div class="kisi-group-heading"><h2>${escapeHTML(group)}</h2><span>${rows.length} indikator</span></div>${rows.map(entry => `<label class="kisi-row"><span class="kisi-number">${entry.number}</span><span class="kisi-copy"><strong>${escapeHTML(entry.title)}</strong><p>${escapeHTML(entry.detail)}</p></span><input class="kisi-check" type="checkbox" data-kisi-check="${entry.id}" aria-label="Tandai ${escapeHTML(entry.title)} sudah dipahami" ${state.kisiDone[entry.id] ? "checked" : ""}></label>`).join("")}</section>`).join("");
  }

  function renderMaterials() {
    document.getElementById("materials-nav").innerHTML = window.MATERI.map((item, index) => `<button type="button" class="material-nav-button ${index === activeMaterial ? "is-active" : ""}" data-material="${index}">${escapeHTML(item.title)}<small>${escapeHTML(subjectNames[item.subject])}</small></button>`).join("");
    const item = window.MATERI[activeMaterial];
    document.getElementById("material-reading").innerHTML = `<h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.summary)}</p><ul>${item.points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul><p class="source-note"><strong>Bahan:</strong> ${escapeHTML(item.source)}</p><button type="button" class="button button-primary" data-start-subject="${item.subject}">Latihan ${escapeHTML(subjectNames[item.subject])}</button>`;
    document.getElementById("official-sources").innerHTML = window.SOURCES.map(source => `<div class="source-row"><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)}</a><span>${escapeHTML(source.note)}</span></div>`).join("");
  }

  document.addEventListener("click", event => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      showView(viewButton.dataset.view);
      return;
    }
    const chooseSubjectButton = event.target.closest("[data-action='choose-subject']");
    if (chooseSubjectButton) { openSubjectList(); return; }
    const subjectButton = event.target.closest("[data-start-subject]");
    if (subjectButton) { startQuiz(subjectButton.dataset.startSubject, "practice", subjectButton.dataset.resume === "true"); return; }
    const kisiButton = event.target.closest("[data-kisi-subject]");
    if (kisiButton) { setKisiSubject(kisiButton.dataset.kisiSubject); return; }
    const materialButton = event.target.closest("[data-material]");
    if (materialButton) { activeMaterial = Number(materialButton.dataset.material); renderMaterials(); return; }
    const optionButton = event.target.closest("[data-option]");
    if (optionButton) { toggleOption(Number(optionButton.dataset.option)); return; }
    const jumpButton = event.target.closest("[data-jump]");
    if (jumpButton) { currentIndex = Number(jumpButton.dataset.jump); renderQuiz(); return; }
    const reviewButton = event.target.closest("[data-review-id]");
    if (reviewButton) {
      const index = sessionQuestions.findIndex(question => question.id === reviewButton.dataset.reviewId);
      if (index >= 0) { currentIndex = index; quizFinished = false; renderQuiz(); document.getElementById("question-count").scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
  });

  document.getElementById("quiz-subject").addEventListener("change", event => startQuiz(event.target.value, document.getElementById("quiz-mode").value));
  document.getElementById("quiz-mode").addEventListener("change", event => { quizMode = event.target.value; quizFinished = false; renderQuiz(); });
  document.getElementById("submit-answer").addEventListener("click", submitCurrent);
  document.getElementById("previous-question").addEventListener("click", () => changeQuestion(-1));
  document.getElementById("next-question").addEventListener("click", () => changeQuestion(1));
  document.getElementById("finish-quiz").addEventListener("click", showResults);
  document.getElementById("restart-quiz").addEventListener("click", restartQuiz);
  document.getElementById("mark-question").addEventListener("click", () => {
    const question = currentQuestion();
    const before = state.answers[question.id] || { selected: [], submitted: false, flagged: false };
    updateAnswer(question.id, { flagged: !before.flagged });
    renderQuiz();
  });
  document.getElementById("kisi-search").addEventListener("input", renderKisi);
  document.getElementById("kisi-content").addEventListener("change", event => {
    if (!event.target.matches("[data-kisi-check]")) return;
    state.kisiDone[event.target.dataset.kisiCheck] = event.target.checked;
    saveState("Progres kisi-kisi tersimpan.");
    renderKisi();
  });

  renderHome();
})();
