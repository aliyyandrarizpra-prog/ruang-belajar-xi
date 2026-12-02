(() => {
  const rawQuestions = [...window.Q_PANCASILA, ...window.Q_EXTRA_PANCASILA, ...window.Q_BAHASA, ...window.Q_EXTRA_BAHASA, ...window.Q_PABP, ...window.Q_EXTRA_PABP, ...window.Q_PJOK, ...window.Q_ENGLISH, ...window.Q_SEJARAH, ...window.Q_KIK, ...window.Q_MPP, ...window.Q_MATEMATIKA, ...window.Q_MKK_DKV, ...window.Q_MKK_PPLG];
  const subjectNames = { pancasila: "Pendidikan Pancasila", bahasa: "Bahasa Indonesia", pabp: "PABP", pjok: "PJOK", english: "Bahasa Inggris", sejarah: "Sejarah", kik: "KIK", mpp: "MPP 1 DKV XI", matematika: "Matematika", mkk: "MKK DKV", pplg: "MKK PPLG" };
  const subjectFullNames = { ...subjectNames, kik: "Kreativitas, Inovasi & Kewirausahaan (KIK)", mpp: "MPP 1 DKV XI · Artificial Intelligence", matematika: "Matematika · ASAS XI Ganjil 2026" };
  const unitSubjects = new Set(["kik", "mpp"]);
  function queueMotionRefresh(view = activeView) {
    requestAnimationFrame(() => window.studyMotion?.refresh(view));
  }

  function scrollToTarget(target, { block = "start", offset = -20, duration = 0.75 } = {}) {
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset, duration });
      return;
    }
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (typeof target === "number") window.scrollTo({ top: target, behavior });
    else target?.scrollIntoView({ behavior, block });
  }

  function materialTitleForTopic(subject, topic, group = "") {
    const text = `${group} ${topic}`.toLocaleLowerCase("id");
    if (subject === "sejarah") {
      if (/sejarah dan kehidupan kontemporer|literasi sejarah digital|media sosial|hoaks|\bai\b|etika digital|transformasi digital|revolusi industri|dunia kerja|informasi sejarah/.test(text)) return "Sejarah digital dan kehidupan kontemporer";
      if (/sumber|primer|sekunder|arsip|heuristik|kritik|verifikasi|interpretasi|kredibilitas|lisan|tertulis|benda/.test(text)) return "Sumber dan penelitian sejarah";
      if (/diakronis|sinkronis|kronologi|linimasa/.test(text)) return "Kronologi, diakronis, dan sinkronis";
      if (/manusia|pelaku|tokoh|generasi muda|pergerakan|pendidikan nasional/.test(text)) return "Manusia sebagai pelaku sejarah";
      if (/manfaat|refleksi|identitas|masa depan|nilai perjuangan|pengambilan keputusan/.test(text)) return "Manfaat dan refleksi sejarah";
      return "Hakikat dan konsep sejarah";
    }
    if (subject === "pancasila") {
      if (group === "Hierarki peraturan" || /hierarki|lex superior|peraturan|pencabutan|pengujian|kekuatan mengikat/.test(text)) return "Hierarki dan pengujian peraturan";
      if (group === "Hak dan kewajiban" || /\bhak\b|kewajiban|demokrasi di era digital|tantangan hak|keseimbangan hak/.test(text)) return "Hak, kewajiban, dan demokrasi digital";
      if (group === "Sejarah konstitusi" || /periodisasi|konstituante|dekrit|konstitusi ris|\bris\b|\buuds\b|amandemen|reformasi|perumusan uud|pengesahan uud|ppki|bpupki|negara bagian|hasil sidang/.test(text)) return "Sejarah konstitusi Indonesia";
      return "Konstitusi dan UUD 1945";
    }
    if (subject === "bahasa") {
      if (/temporal/.test(text)) return "Konjungsi temporal";
      if (/resensi|rekomendasi|evaluasi objektif|konjungsi penerang|konjungsi sebab|konjungsi pertentangan|kata kerja mental/.test(text) || group === "Teks Resensi") {
        if (/konjungsi|kata kerja mental|bahasa dan penilaian|evaluasi objektif|menyunting rekomendasi|saran dan rekomendasi/.test(text)) return "Bahasa dan penilaian dalam resensi";
        return "Teks resensi";
      }
      return "Teks prosedur";
    }
    if (subject === "pabp") {
      if (/perkelahian|asy-syura|konflik|labelling/.test(text)) return "Mencegah perkelahian dan memperbaiki konflik";
      if (/khamr|maisir|narkoba|zat adiktif|zat berbahaya|penyalahgunaan zat|pencegahan|qiyas|al-ma'idah|bab 3|intoxicants|harmful substances/.test(text)) return "Menjauhi khamr, maisir, dan narkoba";
      if (/janji|syukur|nikmat|ibrahim|al-isra/.test(text)) return "Memenuhi janji dan mensyukuri nikmat";
      if (/lisan|tabayun|prasangka|tajassus|ghibah|buhtan|aib|al-hujurat|al-ahzab|speaking politely|menjaga kehormatan/.test(text)) return "Memelihara lisan, tabayun, dan menjaga aib";
      return "Berpikir kritis dan mencintai IPTEK";
    }
    if (subject === "pjok") {
      if (/basket/.test(text)) return "Bola basket";
      if (/sepak bola|offside|penjaga gawang|lemparan ke dalam|tekel/.test(text)) return "Sepak bola";
      if (/senam lantai|guling|handstand|meroda|round-off|kayang|matras|spotter/.test(text)) return "Senam lantai lanjutan";
      if (/senam irama|irama|pita|simpai|gada|tempo musik|formasi kelompok/.test(text)) return "Senam irama lanjutan";
      return "Atletik panca lomba";
    }
    if (subject === "english") {
      if (/biographical/.test(text)) return "Biographical Recount Text";
      if (/opinion/.test(text)) return "Opinion Text";
      if (/passive/.test(text)) return "Passive Voice";
      if (/pronoun/.test(text)) return "Pronouns";
      if (/personal recount|past tense/.test(text)) return "Past Tenses and Personal Recount";
      return "Incomplete Sentences";
    }
    return "";
  }
  function indicatorForQuestion(question) {
    const level = String(question.level || "").toLocaleLowerCase("id");
    let action = "menentukan jawaban yang sesuai";
    if (level.includes("pemahaman") || level.includes("understanding") || /^c1\b/.test(level) || /^c2\b/.test(level)) action = "mengidentifikasi arti, ciri, atau informasi penting tentang";
    else if (level.includes("penerapan") || level.includes("application") || /^c3\b/.test(level)) action = "menerapkan konsep";
    else if (level.includes("analisis") || level.includes("analysis") || /^c4\b/.test(level)) action = "menghubungkan petunjuk dengan konsep";
    else if (level.includes("evaluasi") || level.includes("evaluation") || /^c5\b/.test(level)) action = "menilai pilihan berdasarkan alasan tentang";
    return `Disajikan sebuah konteks, peserta didik dapat ${action} ${String(question.topic || "materi").toLocaleLowerCase("id")} untuk memilih jawaban yang tepat.`;
  }
  const sourceQuestions = rawQuestions.map(question => {
    const materialTitle = question.materialTitle || materialTitleForTopic(question.subject, question.topic, question.topic);
    const material = window.MATERI.find(item => item.subject === question.subject && item.title === materialTitle);
    const mappedIndicator = ["mkk", "pplg"].includes(question.subject) && question.indicatorNo
      ? window.KISI[question.subject].flatMap(group => group.items).find(item => item.number === question.indicatorNo)?.detail
      : "";
    return { ...question, materialTitle, subtopic: question.subtopic || question.topic, indicatorText: question.indicatorText || mappedIndicator || indicatorForQuestion(question), memoryTip: material?.memory || "Pahami kata kunci pada materi, lalu cocokkan dengan informasi dalam konteks." };
  });
  const answerOrderVersion = "balanced-a-e-v1";
  const optionIndexMaps = new Map();
  function balanceAnswerPositions(questionList) {
    const counts = { pancasila: [0,0,0,0,0], bahasa: [0,0,0,0,0], pabp: [0,0,0,0,0], pjok: [0,0,0,0,0], english: [0,0,0,0,0], sejarah: [0,0,0,0,0], kik: [0,0,0,0,0], mpp: [0,0,0,0,0], matematika: [0,0,0,0,0], mkk: [0,0,0,0,0], pplg: [0,0,0,0,0] };
    const seen = { pancasila: 0, bahasa: 0, pabp: 0, pjok: 0, english: 0, sejarah: 0, kik: 0, mpp: 0, matematika: 0, mkk: 0, pplg: 0 };
    return questionList.map(question => {
      if (question.preserveOptionOrder) return { ...question, answer: [...question.answer] };
      const subjectCounts = counts[question.subject];
      const tieStart = seen[question.subject] % 5;
      const correctIndexes = [...question.answer].sort((a,b) => a-b);
      const newAnswer = question.options.map((_, index) => index)
        .sort((a,b) => subjectCounts[a] - subjectCounts[b] || ((a - tieStart + 5) % 5) - ((b - tieStart + 5) % 5))
        .slice(0, correctIndexes.length)
        .sort((a,b) => a-b);
      const nextOptions = new Array(question.options.length);
      const oldToNew = new Array(question.options.length);
      correctIndexes.forEach((oldIndex, position) => {
        const newIndex = newAnswer[position];
        nextOptions[newIndex] = question.options[oldIndex];
        oldToNew[oldIndex] = newIndex;
        subjectCounts[newIndex]++;
      });
      const distractors = question.options.map((option, index) => ({ option, index })).filter(item => !question.answer.includes(item.index));
      const openPositions = Array.from({ length: nextOptions.length }, (_, index) => index).filter(index => !newAnswer.includes(index));
      distractors.forEach((item, position) => {
        const newIndex = openPositions[position];
        nextOptions[newIndex] = item.option;
        oldToNew[item.index] = newIndex;
      });
      optionIndexMaps.set(question.id, oldToNew);
      seen[question.subject]++;
      return { ...question, options: nextOptions, answer: newAnswer };
    });
  }
  const questions = balanceAnswerPositions(sourceQuestions);
  const subjectCounts = Object.fromEntries(Object.keys(subjectNames).map(subject => [subject, questions.filter(question => question.subject === subject).length]));
  const storeKey = "ruang-belajar-xi-v1";
  const emptyState = { answers: {}, kisiDone: {}, answerOrderVersion };
  let state = loadState();
  let activeView = "home";
  let activeKisi = "pancasila";
  let activeMaterial = 0;
  let quizSubject = "pancasila";
  let quizMaterialId = "";
  let quizMode = "practice";
  let sessionQuestions = questions.filter(question => question.subject === quizSubject);
  let currentIndex = 0;
  let quizFinished = false;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || "{}");
      const loaded = { ...emptyState, ...saved, answers: saved.answers || {}, kisiDone: saved.kisiDone || {} };
      if (saved.answerOrderVersion !== answerOrderVersion) {
        Object.entries(loaded.answers).forEach(([questionId, answer]) => {
          const oldToNew = optionIndexMaps.get(questionId);
          if (!oldToNew || !Array.isArray(answer.selected)) return;
          answer.selected = answer.selected.map(index => oldToNew[index]).filter(Number.isInteger);
        });
        loaded.answerOrderVersion = answerOrderVersion;
        if (Object.keys(loaded.answers).length || Object.keys(loaded.kisiDone).length) {
          try { localStorage.setItem(storeKey, JSON.stringify(loaded)); } catch {}
        }
      }
      return loaded;
    } catch { return { ...emptyState }; }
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
    scrollToTarget(0);
    queueMotionRefresh(view);
  }

  function openSubjectList() {
    showView("home");
    requestAnimationFrame(() => scrollToTarget(document.getElementById("subjects-title")));
  }

  function renderQuizPickers() {
    const subjectValue = document.getElementById("quiz-subject-value");
    const subjectOptions = document.getElementById("quiz-subject-options");
    const materialControl = document.getElementById("quiz-material-control");
    const materialValue = document.getElementById("quiz-material-value");
    const materialOptions = document.getElementById("quiz-material-options");
    const modeValue = document.getElementById("quiz-mode-value");
    const modeOptions = document.getElementById("quiz-mode-options");
    if (!subjectValue || !subjectOptions) return;
    subjectValue.textContent = subjectFullNames[quizSubject] || subjectNames[quizSubject];
    subjectOptions.innerHTML = Object.entries(subjectNames).map(([key, name]) => {
      const unitCount = window.MATERI.filter(item => item.subject === key).length;
      const detail = unitSubjects.has(key) ? `${unitCount} materi · 20 soal per materi` : `${subjectCounts[key]} soal latihan`;
      return `<button type="button" class="quiz-picker-option" data-quiz-subject="${key}" aria-pressed="${key === quizSubject}"><span class="quiz-picker-option-copy"><strong>${escapeHTML(subjectFullNames[key] || name)}</strong><small>${detail}</small></span><span class="quiz-picker-count">${unitSubjects.has(key) ? `${unitCount} materi` : subjectCounts[key]}</span></button>`;
    }).join("");
    const units = window.MATERI.filter(item => item.subject === quizSubject);
    const activeUnit = units.find(item => item.id === quizMaterialId) || units[0];
    if (materialControl) materialControl.hidden = !unitSubjects.has(quizSubject);
    const materialLabel = materialControl?.querySelector("span");
    if (materialLabel) materialLabel.textContent = `Materi ${subjectNames[quizSubject]} · 20 soal`;
    const materialSummary = document.querySelector("#quiz-material-picker summary");
    if (materialSummary) materialSummary.setAttribute("aria-label", `Pilih materi ${subjectNames[quizSubject]}`);
    if (activeUnit && materialValue) materialValue.textContent = activeUnit.title;
    if (materialOptions) materialOptions.innerHTML = units.map(item => {
      const unitQuestions = questions.filter(question => question.subject === quizSubject && question.materialId === item.id);
      const done = unitQuestions.filter(hasAnswer).length;
      return `<button type="button" class="quiz-picker-option" data-quiz-material="${escapeHTML(item.id)}" aria-pressed="${item.id === quizMaterialId}"><span class="quiz-picker-option-copy"><strong>${escapeHTML(item.title)}</strong><small>20 soal · ${done} dijawab</small></span><span class="quiz-picker-count">${done}/20</span></button>`;
    }).join("");
    if (modeValue) modeValue.textContent = quizMode === "exam" ? "Mode simulasi, hasil di akhir" : "Mode latihan, ada pembahasan";
    if (modeOptions) modeOptions.innerHTML = [
      ["practice", "Mode latihan, ada pembahasan", "Dapatkan pembahasan setelah menjawab."],
      ["exam", "Mode simulasi, hasil di akhir", "Kerjakan dulu; lihat ringkasan nilai di akhir."]
    ].map(([value, label, detail]) => `<button type="button" class="quiz-picker-option" data-quiz-mode="${value}" aria-pressed="${value === quizMode}"><span class="quiz-picker-option-copy"><strong>${label}</strong><small>${detail}</small></span></button>`).join("");
  }

  function startQuiz(subject = "pancasila", mode = "practice", resume = false, requestedMaterialId = "") {
    quizSubject = subject;
    quizMode = mode;
    if (unitSubjects.has(subject)) {
      const units = window.MATERI.filter(item => item.subject === subject);
      if (requestedMaterialId && units.some(item => item.id === requestedMaterialId)) quizMaterialId = requestedMaterialId;
      else if (resume) {
        const nextUnit = units.find(item => questions.some(question => question.subject === subject && question.materialId === item.id && !hasAnswer(question)));
        if (nextUnit) quizMaterialId = nextUnit.id;
      } else if (!units.some(item => item.id === quizMaterialId)) quizMaterialId = units[0]?.id || "";
    }
    sessionQuestions = questions.filter(question => question.subject === subject && (!unitSubjects.has(subject) || question.materialId === quizMaterialId));
    quizFinished = false;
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
      const total = subjectCounts[key] || 0;
      const unitCount = window.MATERI.filter(item => item.subject === key).length;
      const description = unitSubjects.has(key) ? `${unitCount} materi · 20 soal per materi` : key === "matematika" ? `${total} soal · peluang & kaidah pencacahan` : key === "mkk" ? "80 soal · 50 indikator kisi-kisi" : key === "pplg" ? "80 soal · basis data, SQL, Kotlin, dan Android" : `${total} soal berbasis konteks`;
      const buttonLabel = unitSubjects.has(key) ? "Pilih materi" : done > 0 ? "Lanjutkan" : "Latihan mapel";
      return `<div class="subject-row">
        <div><h3>${escapeHTML(subjectFullNames[key] || name)}</h3><small>${description}</small></div>
        <div class="subject-progress"><span>${done}/${total}</span><div class="progress-track" aria-hidden="true"><span style="width:${done / total * 100}%"></span></div></div>
        <button class="button button-quiet" type="button" data-start-subject="${key}" data-resume="${done > 0}">${buttonLabel}</button>
      </div>`;
    }).join("");
    document.getElementById("header-progress-text").textContent = `Progres: ${answered} dijawab`;
    queueMotionRefresh("home");
  }

  function renderQuiz() {
    renderQuizPickers();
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
    document.getElementById("question-content").innerHTML = question.preserveSourceText ? `
      <h2 class="question-prompt">${escapeHTML(question.prompt)}</h2>` : `
      <section class="question-learning" aria-label="Panduan belajar soal">
        <div class="question-study-grid">
          <div class="question-study-field"><span>Materi</span><strong>${escapeHTML(question.materialTitle)}</strong></div>
          <div class="question-study-field"><span>Submateri</span><strong>${escapeHTML(question.subtopic)}</strong></div>
        </div>
        <div class="question-indicator"><span>Indikator soal</span><p>${escapeHTML(question.indicatorText)}</p></div>
        ${quizMode === "practice" ? `<p class="question-memory"><strong>Hafalan cepat:</strong> ${escapeHTML(question.memoryTip)}</p>` : ""}
      </section>
      <section class="question-context" aria-label="Stimulus atau konteks">
        <p class="question-context-label">Stimulus / konteks</p>
        ${question.stimulus ? `<p class="stimulus">${escapeHTML(question.stimulus)}</p>` : ""}
      </section>
      <h2 class="question-prompt">${escapeHTML(question.prompt)}</h2>
      ${question.answer.length > 1 && !question.preserveSourceText ? `<p class="answer-instruction">Soal ini membutuhkan lebih dari satu jawaban. Pilih ${question.answer.length} opsi yang benar.</p>` : ""}`;
    const feedback = document.getElementById("answer-feedback");
    if (quizMode === "practice" && answer.submitted) {
      feedback.hidden = false;
      if (question.ungraded) {
        feedback.className = "answer-feedback is-ungraded";
        feedback.innerHTML = `<strong>Soal ini tidak dinilai.</strong><span>${escapeHTML(question.explanation)}</span>`;
      } else {
        const correct = isCorrect(question, answer.selected);
        feedback.className = `answer-feedback ${correct ? "is-correct" : "is-wrong"}`;
        feedback.innerHTML = `<strong>${correct ? "Jawabanmu tepat." : `Belum tepat. Kunci: ${answerLabels(question.answer)}.`}</strong><span><b>Pembahasan sederhana:</b> ${escapeHTML(question.explanation)}</span>`;
      }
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
      if (isLocked && !question.ungraded && question.answer.includes(index)) classes.push("is-correct");
      if (isLocked && !question.ungraded && selected && !question.answer.includes(index)) classes.push("is-wrong");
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
    scrollToTarget(document.getElementById("question-count"), { offset: -20, duration: 0.35 });
  }

  function showResults() {
    quizFinished = true;
    const ungradedQuestions = sessionQuestions.filter(question => question.ungraded);
    const gradedQuestions = sessionQuestions.filter(question => !question.ungraded);
    const answeredQuestions = gradedQuestions.filter(hasAnswer);
    const correctQuestions = answeredQuestions.filter(question => isCorrect(question, state.answers[question.id].selected));
    const missed = gradedQuestions.filter(question => !isCorrect(question, state.answers[question.id]?.selected || []));
    const percent = gradedQuestions.length ? Math.round(correctQuestions.length / gradedQuestions.length * 100) : 0;
    const panel = document.getElementById("quiz-results");
    panel.hidden = false;
    const resultTitle = unitSubjects.has(quizSubject) ? `${subjectFullNames[quizSubject]} · ${window.MATERI.find(item => item.id === quizMaterialId)?.title || ""}` : subjectFullNames[quizSubject];
    panel.innerHTML = `<div class="result-header"><div><h2>Hasil latihan</h2><p>${escapeHTML(resultTitle)} · ${quizMode === "exam" ? "Mode simulasi" : "Mode latihan"}</p></div><strong class="result-score">${percent}%</strong></div>
      <div class="result-breakdown"><span><strong>${correctQuestions.length}</strong> benar</span><span><strong>${answeredQuestions.length - correctQuestions.length}</strong> perlu ditinjau</span><span><strong>${gradedQuestions.length - answeredQuestions.length}</strong> belum dijawab</span><span><strong>${ungradedQuestions.length}</strong> tidak dinilai</span></div>
      <div class="result-review"><h3>Soal untuk ditinjau</h3>${missed.length ? missed.map(question => `<div class="review-row"><h3>${escapeHTML(question.topic)} · ${escapeHTML(question.prompt)}</h3><p><strong>Kunci:</strong> ${answerLabels(question.answer)}.</p><p>${escapeHTML(question.explanation)}</p><button class="text-button" type="button" data-review-id="${question.id}">Buka soal</button></div>`).join("") : `<p>${ungradedQuestions.length ? "Semua soal yang dinilai dijawab tepat." : "Semua jawaban tepat. Kerja bagus."}</p>`}${ungradedQuestions.map(question => `<div class="review-row"><h3>Soal ${question.sourceNumber} tidak dinilai</h3><p>${escapeHTML(question.explanation)}</p></div>`).join("")}</div>`;
    queueMotionRefresh("quiz");
    scrollToTarget(panel);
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
    if (unitSubjects.has(activeKisi)) {
      let number = 0;
      return window.KISI[activeKisi].flatMap((group, groupIndex) => group.items.map((item, itemIndex) => ({
        id: `${activeKisi}-${groupIndex + 1}-${itemIndex + 1}`,
        number: ++number,
        group: group.group,
        title: item.title,
        detail: item.detail,
        materialTitle: group.materialTitle
      })));
    }
    if (activeKisi === "mkk" || activeKisi === "pplg") {
      return window.KISI[activeKisi].flatMap(group => group.items.map(item => ({
        id: `${activeKisi}-${item.number}`,
        number: item.number,
        group: group.group,
        title: item.title,
        detail: `${item.detail} · ${item.level} · ${item.form}`,
        materialTitle: group.materialTitle
      })));
    }
    if (activeKisi === "sejarah") {
      return window.KISI.sejarah.map(([number, group, title, competency, type]) => ({
        id: `sejarah-${number}`,
        number,
        group,
        title,
        detail: `${competency} · ${type}`
      }));
    }
    if (activeKisi === "english" || activeKisi === "pjok") {
      let number = 0;
      return window.KISI[activeKisi].flatMap(group => group.items.map(title => ({ id: activeKisi + "-" + (++number), number, group: group.group, title, detail: "Indikator latihan " + subjectNames[activeKisi] + " kelas XI." })));
    }
    if (activeKisi === "pancasila") {
      return window.KISI.pancasila.map(([number, group, title]) => ({ id: `pancasila-${number}`, number, group, title, detail: "Indikator pada kisi-kisi Pendidikan Pancasila kelas XI." }));
    }
    if (activeKisi === "bahasa") {
      let number = 0;
      return window.KISI.bahasa.flatMap(group => group.items.map(title => ({ id: `bahasa-${++number}`, number, group: group.group, title, detail: "Topik yang tercantum pada kisi-kisi Bahasa Indonesia." })));
    }
    return window.KISI.pabp.map(([number, group, title, detail]) => ({ id: `pabp-${number}`, number, group, title, detail }));
  }

  function materialIndexForKisiEntry(entry) {
    const title = entry.materialTitle || materialTitleForTopic(activeKisi, entry.title, entry.group);
    return window.MATERI.findIndex(item => item.subject === activeKisi && item.title === title);
  }

  function renderKisi() {
    const search = document.getElementById("kisi-search").value.trim().toLocaleLowerCase("id");
    const entries = kisiEntries();
    const doneCount = entries.filter(entry => state.kisiDone[entry.id]).length;
    document.getElementById("kisi-progress-text").textContent = `${doneCount} dari ${entries.length} indikator ditandai`;
    document.getElementById("kisi-progress-fill").style.width = `${entries.length ? doneCount / entries.length * 100 : 0}%`;
    const filtered = entries.filter(entry => `${entry.title} ${entry.detail} ${entry.group}`.toLocaleLowerCase("id").includes(search));
    if (!filtered.length) {
      document.getElementById("kisi-content").innerHTML = "<p class=empty-state>Tidak ada indikator yang cocok. Coba kata kunci lain.</p>";
      queueMotionRefresh("kisi");
      return;
    }
    const groups = new Map();
    filtered.forEach(entry => {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      groups.get(entry.group).push(entry);
    });
    document.getElementById("kisi-content").innerHTML = [...groups.entries()].map(([group, rows]) => `<section class="kisi-group"><div class="kisi-group-heading"><h2>${escapeHTML(group)}</h2><span>${rows.length} indikator</span></div>${rows.map(entry => {
      const materialIndex = materialIndexForKisiEntry(entry);
      return `<div class="kisi-row"><span class="kisi-number">${entry.number}</span><button class="kisi-copy kisi-open" type="button" data-kisi-open="${materialIndex}" ${materialIndex < 0 ? "disabled" : ""}><strong>${escapeHTML(entry.title)}</strong><p>${escapeHTML(entry.detail)}</p><span class="kisi-open-label">Buka materi</span></button><label class="kisi-check-wrap"><input class="kisi-check" type="checkbox" data-kisi-check="${entry.id}" aria-label="Tandai ${escapeHTML(entry.title)} sudah dipahami" ${state.kisiDone[entry.id] ? "checked" : ""}></label></div>`;
    }).join("")}</section>`).join("");
    queueMotionRefresh("kisi");
  }

  function renderMaterials() {
    document.getElementById("materials-nav").innerHTML = window.MATERI.map((item, index) => `<button type="button" class="material-nav-button ${index === activeMaterial ? "is-active" : ""}" data-material="${index}">${escapeHTML(item.title)}<small>${escapeHTML(subjectNames[item.subject])}</small></button>`).join("");
    const item = window.MATERI[activeMaterial];
    const materialKey = `${item.subject}|${item.title}`;
    const simple = (window.MATERI_MUDAH && window.MATERI_MUDAH[materialKey]) || {};
    const definition = simple.definition || window.DEFINISI_MATERI[materialKey] || item.summary;
    const summary = simple.summary || item.summary;
    const points = simple.points || item.points;
    const example = simple.example || item.example;
    const memory = simple.memory || item.memory;
    const materialAttribute = item.id ? `data-start-material="${escapeHTML(item.id)}"` : "";
    const practiceLabel = unitSubjects.has(item.subject) ? "Latihan materi ini" : `Latihan ${subjectNames[item.subject]}`;
    document.getElementById("material-reading").innerHTML = `<h2>${escapeHTML(item.title)}</h2><aside class="material-definition"><strong>Pengertian mudah</strong><p>${escapeHTML(definition)}</p></aside><aside class="material-example"><strong>Contoh singkat</strong><p>${escapeHTML(example)}</p></aside><aside class="material-memory"><strong>Ingat ini</strong><p>${escapeHTML(memory)}</p></aside><details class="material-more"><summary>Baca penjelasan tambahan</summary><p>${escapeHTML(summary)}</p><ul>${points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul></details><p class="source-note"><strong>Bahan:</strong> ${escapeHTML(item.source)}</p><button type="button" class="button button-primary" data-start-subject="${item.subject}" ${materialAttribute}>${escapeHTML(practiceLabel)}</button>`;
    document.getElementById("official-sources").innerHTML = window.SOURCES.map(source => `<div class="source-row"><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)}</a><span>${escapeHTML(source.note)}</span></div>`).join("");
    queueMotionRefresh("materi");
  }

  document.addEventListener("click", event => {
    if (!event.target.closest(".quiz-picker")) document.querySelectorAll(".quiz-picker[open]").forEach(picker => { picker.open = false; });
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      event.preventDefault();
      showView(viewButton.dataset.view);
      return;
    }
    const chooseSubjectButton = event.target.closest("[data-action='choose-subject']");
    if (chooseSubjectButton) { openSubjectList(); return; }
    const subjectButton = event.target.closest("[data-start-subject]");
    if (subjectButton) { startQuiz(subjectButton.dataset.startSubject, "practice", subjectButton.dataset.resume === "true", subjectButton.dataset.startMaterial || ""); return; }
    const quizSubjectOption = event.target.closest("[data-quiz-subject]");
    if (quizSubjectOption) {
      document.getElementById("quiz-subject-picker").open = false;
      startQuiz(quizSubjectOption.dataset.quizSubject, quizMode, false);
      return;
    }
    const quizMaterialOption = event.target.closest("[data-quiz-material]");
    if (quizMaterialOption) {
      document.getElementById("quiz-material-picker").open = false;
      startQuiz(quizSubject, quizMode, true, quizMaterialOption.dataset.quizMaterial);
      return;
    }
    const quizModeOption = event.target.closest("[data-quiz-mode]");
    if (quizModeOption) {
      document.getElementById("quiz-mode-picker").open = false;
      quizMode = quizModeOption.dataset.quizMode;
      quizFinished = false;
      renderQuiz();
      return;
    }
    const kisiButton = event.target.closest("[data-kisi-subject]");
    if (kisiButton) { setKisiSubject(kisiButton.dataset.kisiSubject); return; }
    const kisiOpenButton = event.target.closest("[data-kisi-open]");
    if (kisiOpenButton && !kisiOpenButton.disabled) {
      activeMaterial = Number(kisiOpenButton.dataset.kisiOpen);
      showView("materi");
      return;
    }
    const materialButton = event.target.closest("[data-material]");
    if (materialButton) { activeMaterial = Number(materialButton.dataset.material); renderMaterials(); return; }
    const optionButton = event.target.closest("[data-option]");
    if (optionButton) { toggleOption(Number(optionButton.dataset.option)); return; }
    const jumpButton = event.target.closest("[data-jump]");
    if (jumpButton) { currentIndex = Number(jumpButton.dataset.jump); renderQuiz(); return; }
    const reviewButton = event.target.closest("[data-review-id]");
    if (reviewButton) {
      const index = sessionQuestions.findIndex(question => question.id === reviewButton.dataset.reviewId);
      if (index >= 0) { currentIndex = index; quizFinished = false; renderQuiz(); scrollToTarget(document.getElementById("question-count"), { offset: -80, duration: 0.45 }); }
    }
  });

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
