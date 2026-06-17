/*
 * app.js — UI 렌더링·이벤트 처리.
 * 의존: window.QUIZ_DATA, window.QUIZ_CONCEPTS, window.Grading, window.ProgressStore
 */

(function () {
  "use strict";

  /* ----------------------------- 상태 ----------------------------- */

  var progress = window.ProgressStore.load();
  var currentView = { type: "week", weekIndex: 0 };

  /* --------------------------- DOM 참조 --------------------------- */

  var navDrawerEl  = document.getElementById("nav-drawer");
  var navOverlayEl = document.getElementById("nav-overlay");
  var navToggleEl  = document.getElementById("nav-toggle");
  var mainEl       = document.getElementById("main");
  var phaseTitleEl = document.getElementById("phase-title");
  var statusEl     = document.getElementById("storage-status");
  var authEl       = document.getElementById("auth-area");

  /* ------------------------ 드로어 개폐 ------------------------- */

  function openNav() {
    navDrawerEl.classList.add("is-open");
    navOverlayEl.classList.add("is-open");
  }

  function closeNav() {
    navDrawerEl.classList.remove("is-open");
    navOverlayEl.classList.remove("is-open");
  }

  /* --------------------------- 유틸 --------------------------- */

  function getAllQuestions() {
    var all = [];
    window.QUIZ_DATA.weeks.forEach(function (w) {
      w.questions.forEach(function (q) { all.push(q); });
    });
    return all;
  }

  function getWrongQuestions() {
    return getAllQuestions().filter(function (q) {
      var p = progress[q.id];
      return p && p.status === "wrong";
    });
  }

  function countWeekCorrect(week) {
    return week.questions.reduce(function (acc, q) {
      var p = progress[q.id];
      return acc + (p && p.status === "correct" ? 1 : 0);
    }, 0);
  }

  function categoryLabel(cat) {
    if (cat === "grammar") return "문법";
    if (cat === "vocab")   return "단어";
    if (cat === "reading") return "독해";
    return cat;
  }

  function makeEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* --------------------------- 진도 갱신 -------------------------- */

  function recordResult(qid, isCorrect, userAnswer) {
    progress[qid] = { status: isCorrect ? "correct" : "wrong", answer: userAnswer };
    var ok = window.ProgressStore.save(progress);
    if (!ok) renderStorageStatus();
  }

  /* ------------- 배지 제자리 업데이트 (DOM 재구축 없이) ------------- */

  function updateBadgeInPlace(qid, status) {
    var card = mainEl.querySelector('[data-qid="' + qid + '"]');
    if (!card) return;
    var head = card.querySelector(".card-head");
    var old = head.querySelector(".result-badge");
    if (old) head.removeChild(old);
    var label = status === "correct" ? "정답" : "오답";
    var badge = makeEl("span", "result-badge is-" + status, label);
    head.appendChild(badge);
  }

  /* ------------------- 오답 복습 즉시 표시 박스 ------------------- */

  function renderWrongSummary(q) {
    var prev = progress[q.id];
    if (!prev || prev.status !== "wrong") return null;

    var box = makeEl("div", "wrong-summary");
    var answerText = Array.isArray(q.accepted) ? q.accepted.join(" / ") : q.accepted;

    var row = makeEl("div", "wrong-summary-row");
    row.appendChild(makeEl("span", "wrong-label", "내 답"));
    row.appendChild(makeEl("span", "wrong-prev", prev.answer || "(미입력)"));
    row.appendChild(makeEl("span", "wrong-arrow", "→"));
    row.appendChild(makeEl("span", "wrong-correct", answerText));
    box.appendChild(row);

    if (q.explain) box.appendChild(makeEl("p", "wrong-explain", q.explain));
    return box;
  }

  /* ---------------------- 개념 정리 섹션 렌더 ---------------------- */

  function renderConceptSection(concepts) {
    var section = makeEl("div", "concept-section");

    var toggle = makeEl("button", "concept-toggle");
    toggle.appendChild(makeEl("span", "", "개념 정리"));
    var icon = makeEl("span", "concept-icon", "▼");
    toggle.appendChild(icon);

    var body = makeEl("div", "concept-body is-hidden");

    concepts.forEach(function (c) {
      var card = makeEl("div", "concept-card");
      card.appendChild(makeEl("h3", "concept-title", c.title));
      c.body.split("\n").forEach(function (line) {
        card.appendChild(makeEl("p", "concept-line", line));
      });
      body.appendChild(card);
    });

    toggle.addEventListener("click", function () {
      var hidden = body.classList.toggle("is-hidden");
      icon.textContent = hidden ? "▼" : "▲";
    });

    section.appendChild(toggle);
    section.appendChild(body);
    return section;
  }

  /* ------------------------- 문제 카드 렌더 ------------------------ */

  function renderQuestionCard(q, opts) {
    var isReview = opts && opts.isReview;
    var card = makeEl("section", "card");
    card.dataset.qid = q.id; // 배지 제자리 업데이트용

    // 헤더
    var head = makeEl("div", "card-head");
    head.appendChild(makeEl("span", "tag tag-" + q.category, categoryLabel(q.category)));
    var prev = progress[q.id];
    if (prev) {
      var badge = makeEl("span",
        "result-badge " + (prev.status === "correct" ? "is-correct" : "is-wrong"),
        prev.status === "correct" ? "정답" : "오답"
      );
      head.appendChild(badge);
    }
    card.appendChild(head);

    // 오답 복습 즉시 표시
    if (isReview) {
      var summary = renderWrongSummary(q);
      if (summary) card.appendChild(summary);
    }

    card.appendChild(makeEl("p", "prompt", q.prompt));

    var inputWrap = makeEl("div", "input-wrap");
    var feedback  = makeEl("div", "feedback");

    if (q.type === "mc") {
      renderMultipleChoice(q, inputWrap, feedback);
    } else {
      renderFillInput(q, inputWrap, feedback);
    }

    card.appendChild(inputWrap);
    card.appendChild(feedback);
    return card;
  }

  function renderMultipleChoice(q, inputWrap, feedback) {
    var groupName = "q_" + q.id;
    var selected = { value: null };

    q.options.forEach(function (opt, i) {
      var id = groupName + "_" + i;
      var label = makeEl("label", "option");
      var radio = document.createElement("input");
      radio.type = "radio"; radio.name = groupName; radio.value = opt; radio.id = id;
      radio.addEventListener("change", function () { selected.value = opt; });
      label.appendChild(radio);
      label.appendChild(makeEl("span", "option-text", opt));
      inputWrap.appendChild(label);
    });

    var btn = makeEl("button", "check-btn", "확인");
    btn.addEventListener("click", function () {
      if (selected.value === null) {
        showFeedback(feedback, "neutral", "보기를 선택하세요.", null);
        return;
      }
      var res = window.Grading.gradeAnswer(selected.value, q.accepted);
      applyFeedback(q, res, selected.value, feedback);
    });
    inputWrap.appendChild(btn);
  }

  function renderFillInput(q, inputWrap, feedback) {
    var input = document.createElement("input");
    input.type = "text";
    input.className = "text-input";
    input.setAttribute("autocomplete", "off");
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("spellcheck", "false");
    input.placeholder = "답 입력";

    var btn = makeEl("button", "check-btn", "확인");

    function check() {
      var res = window.Grading.gradeAnswer(input.value, q.accepted);
      if (res.isEmpty) {
        showFeedback(feedback, "neutral", "답을 입력하세요.", null);
        return;
      }
      applyFeedback(q, res, input.value, feedback);
    }

    btn.addEventListener("click", check);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });

    inputWrap.appendChild(input);
    inputWrap.appendChild(btn);
  }

  /* --------------------------- 피드백 ---------------------------- */

  function applyFeedback(q, res, userAnswer, feedback) {
    recordResult(q.id, res.correct, userAnswer);

    var answerText = Array.isArray(q.accepted) ? q.accepted.join(" / ") : q.accepted;

    if (res.correct) {
      showFeedback(feedback, "correct", "정답입니다.", q.explain);
    } else if (res.accentNearMiss) {
      showFeedback(feedback, "wrong", "철자는 맞지만 악센트가 틀렸어요. 정답: " + answerText, q.explain);
    } else {
      showFeedback(feedback, "wrong", "오답입니다. 정답: " + answerText, q.explain);
    }

    // 세션 모드: 진행바만 업데이트 (피드백 DOM 보존)
    if (currentView.type === "session") {
      currentView.results[currentView.currentIdx] = res.correct;
      renderSessionProgress();
      return;
    }

    // 배지만 제자리 업데이트 — DOM 재구축 없음 → 피드백 유지
    updateBadgeInPlace(q.id, res.correct ? "correct" : "wrong");
    renderNav();
  }

  function showFeedback(feedback, kind, message, explain) {
    feedback.innerHTML = "";
    feedback.className = "feedback feedback-" + kind + " is-visible";
    feedback.appendChild(makeEl("p", "feedback-msg", message));
    if (explain) feedback.appendChild(makeEl("p", "feedback-explain", explain));
  }

  /* ====================== 세션 모드 ====================== */

  function openSessionPicker() {
    var overlay = makeEl("div", "session-overlay");
    var box = makeEl("div", "session-box");

    box.appendChild(makeEl("h2", "session-title", "퀵 세션"));
    box.appendChild(makeEl("p", "session-sub", "문제 수와 범위를 선택하세요."));

    box.appendChild(makeEl("p", "session-section-label", "문제 수"));
    var countWrap = makeEl("div", "session-options");
    var selectedCount = { value: 10 };
    [10, 15, 20].forEach(function (n) {
      var btn = makeEl("button", "session-opt" + (n === 10 ? " is-selected" : ""), n + "문제");
      btn.addEventListener("click", function () {
        countWrap.querySelectorAll(".session-opt").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        selectedCount.value = n;
      });
      countWrap.appendChild(btn);
    });
    box.appendChild(countWrap);

    box.appendChild(makeEl("p", "session-section-label", "출제 범위"));
    var srcWrap = makeEl("div", "session-options");
    var selectedSrc = { value: "all" };
    [{ key:"all", label:"전체" }, { key:"wrong", label:"오답 우선" }].forEach(function (src, i) {
      var btn = makeEl("button", "session-opt" + (i === 0 ? " is-selected" : ""), src.label);
      btn.addEventListener("click", function () {
        srcWrap.querySelectorAll(".session-opt").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        selectedSrc.value = src.key;
      });
      srcWrap.appendChild(btn);
    });
    box.appendChild(srcWrap);

    var actions = makeEl("div", "session-actions");
    var cancelBtn = makeEl("button", "session-cancel", "취소");
    cancelBtn.addEventListener("click", function () { document.body.removeChild(overlay); });
    var startBtn = makeEl("button", "session-start", "시작");
    startBtn.addEventListener("click", function () {
      document.body.removeChild(overlay);
      startSession(selectedCount.value, selectedSrc.value);
    });
    actions.appendChild(cancelBtn);
    actions.appendChild(startBtn);
    box.appendChild(actions);

    overlay.appendChild(box);
    document.body.appendChild(overlay);
  }

  function startSession(count, source) {
    var pool;
    if (source === "wrong") {
      var wrong = getWrongQuestions();
      var rest  = getAllQuestions().filter(function (q) {
        var p = progress[q.id]; return !p || p.status !== "wrong";
      });
      pool = wrong.concat(shuffle(rest));
    } else {
      pool = shuffle(getAllQuestions());
    }
    var questions = pool.slice(0, Math.min(count, pool.length));
    currentView = { type: "session", questions: questions, currentIdx: 0, results: [] };
    renderSessionView();
    renderNav();
    window.scrollTo({ top: 0 });
  }

  function renderSessionProgress() {
    var fill = document.getElementById("session-progress-fill");
    var text = document.getElementById("session-progress-text");
    if (!fill || !text) return;
    var total = currentView.questions.length;
    var done  = currentView.results.filter(function (r) { return r !== undefined; }).length;
    fill.style.width = (done / total * 100) + "%";
    text.textContent = done + " / " + total;
  }

  function renderSessionView() {
    mainEl.innerHTML = "";
    var q     = currentView.questions[currentView.currentIdx];
    var idx   = currentView.currentIdx;
    var total = currentView.questions.length;

    // 진행 바
    var progWrap = makeEl("div", "session-prog-wrap");
    var progBar  = makeEl("div", "session-prog-bar");
    var fill     = makeEl("div", "session-prog-fill");
    fill.id = "session-progress-fill";
    var done = currentView.results.filter(function (r) { return r !== undefined; }).length;
    fill.style.width = (done / total * 100) + "%";
    progBar.appendChild(fill);
    progWrap.appendChild(progBar);
    var txt = makeEl("span", "session-prog-text", done + " / " + total);
    txt.id = "session-progress-text";
    progWrap.appendChild(txt);
    mainEl.appendChild(progWrap);

    mainEl.appendChild(renderQuestionCard(q, {}));

    var nav = makeEl("div", "session-nav");
    if (idx > 0) {
      var prevBtn = makeEl("button", "session-nav-btn", "← 이전");
      prevBtn.addEventListener("click", function () {
        currentView.currentIdx--;
        renderSessionView();
        window.scrollTo({ top: 0 });
      });
      nav.appendChild(prevBtn);
    }
    if (idx < total - 1) {
      var nextBtn = makeEl("button", "session-nav-btn session-nav-next", "다음 →");
      nextBtn.addEventListener("click", function () {
        currentView.currentIdx++;
        renderSessionView();
        window.scrollTo({ top: 0 });
      });
      nav.appendChild(nextBtn);
    } else {
      var finBtn = makeEl("button", "session-nav-btn session-nav-finish", "결과 보기");
      finBtn.addEventListener("click", renderSessionResult);
      nav.appendChild(finBtn);
    }
    mainEl.appendChild(nav);
  }

  function renderSessionResult() {
    mainEl.innerHTML = "";
    var results  = currentView.results;
    var total    = currentView.questions.length;
    var correct  = results.filter(function (r) { return r === true; }).length;
    var answered = results.filter(function (r) { return r !== undefined; }).length;

    var header = makeEl("div", "view-header");
    header.appendChild(makeEl("h2", "view-title", "세션 완료"));
    header.appendChild(makeEl("p", "view-focus", "총 " + total + "문제 중 " + answered + "문제 풀었습니다."));
    header.appendChild(makeEl("p", "view-score", "정답 " + correct + " / " + answered));
    mainEl.appendChild(header);

    currentView.questions.forEach(function (q, i) {
      var r = results[i];
      if (r === undefined) return;
      var row = makeEl("div", "session-result-row " + (r ? "is-correct" : "is-wrong"));
      row.appendChild(makeEl("span", "session-result-icon", r ? "○" : "✕"));
      row.appendChild(makeEl("span", "session-result-prompt", q.prompt));
      mainEl.appendChild(row);
    });

    var again = makeEl("button", "check-btn session-again", "다시 세션 시작");
    again.style.marginTop = "20px";
    again.addEventListener("click", openSessionPicker);
    mainEl.appendChild(again);
  }

  /* ========================= 주차/복습 뷰 ========================= */

  function renderWeekView(weekIndex) {
    var week = window.QUIZ_DATA.weeks[weekIndex];
    mainEl.innerHTML = "";

    var header = makeEl("div", "view-header");
    header.appendChild(makeEl("h2", "view-title", week.title));
    header.appendChild(makeEl("p", "view-focus", week.focus));
    var correct = countWeekCorrect(week);
    header.appendChild(makeEl("p", "view-score", "정답 " + correct + " / " + week.questions.length));
    mainEl.appendChild(header);

    // 개념 정리 섹션
    var concepts = window.QUIZ_CONCEPTS && window.QUIZ_CONCEPTS[week.id];
    if (concepts && concepts.length > 0) {
      mainEl.appendChild(renderConceptSection(concepts));
    }

    week.questions.forEach(function (q) {
      mainEl.appendChild(renderQuestionCard(q, {}));
    });
  }

  function renderReviewView() {
    var wrong = getWrongQuestions();
    mainEl.innerHTML = "";

    var header = makeEl("div", "view-header");
    header.appendChild(makeEl("h2", "view-title", "오답 복습"));
    header.appendChild(makeEl("p", "view-focus", "지금까지 틀린 문제 — 정답과 설명을 바로 확인하고 다시 풀어보세요."));
    header.appendChild(makeEl("p", "view-score", "오답 " + wrong.length + "개"));
    mainEl.appendChild(header);

    if (wrong.length === 0) {
      mainEl.appendChild(makeEl("p", "empty-state", "오답이 없습니다. 문제를 풀면 틀린 문제가 여기에 모입니다."));
      return;
    }
    wrong.forEach(function (q) {
      mainEl.appendChild(renderQuestionCard(q, { isReview: true }));
    });
  }

  function rerenderCurrentView() {
    if (currentView.type === "review") {
      renderReviewView();
    } else if (currentView.type === "session") {
      renderSessionView();
    } else {
      renderWeekView(currentView.weekIndex);
    }
    renderNav();
  }

  /* ----------------------------- 내비 (드로어) ----------------------------- */

  function renderNav() {
    if (!navDrawerEl) return;
    navDrawerEl.innerHTML = "";

    // 닫기 버튼
    var closeBtn = makeEl("button", "nav-close-btn", "✕");
    closeBtn.addEventListener("click", closeNav);
    navDrawerEl.appendChild(closeBtn);

    navDrawerEl.appendChild(makeEl("p", "nav-section-label", "주차별 학습"));

    // 주차 버튼들
    window.QUIZ_DATA.weeks.forEach(function (week, idx) {
      var correct = countWeekCorrect(week);
      var total   = week.questions.length;
      var btn = makeEl("button", "nav-btn", week.title + " (" + correct + "/" + total + ")");
      if (currentView.type === "week" && currentView.weekIndex === idx) btn.classList.add("is-active");
      if (correct === total) btn.classList.add("is-complete");
      btn.addEventListener("click", function () {
        currentView = { type: "week", weekIndex: idx };
        rerenderCurrentView();
        closeNav();
        window.scrollTo({ top: 0 });
      });
      navDrawerEl.appendChild(btn);
    });

    navDrawerEl.appendChild(makeEl("div", "nav-divider"));
    navDrawerEl.appendChild(makeEl("p", "nav-section-label", "특별 모드"));

    var wrongCount = getWrongQuestions().length;
    var reviewBtn = makeEl("button", "nav-btn nav-review", "오답 복습 (" + wrongCount + ")");
    if (currentView.type === "review") reviewBtn.classList.add("is-active");
    reviewBtn.addEventListener("click", function () {
      currentView = { type: "review" };
      rerenderCurrentView();
      closeNav();
      window.scrollTo({ top: 0 });
    });
    navDrawerEl.appendChild(reviewBtn);

    var sessionBtn = makeEl("button", "nav-btn nav-session", "퀵 세션");
    if (currentView.type === "session") sessionBtn.classList.add("is-active");
    sessionBtn.addEventListener("click", function () {
      closeNav();
      openSessionPicker();
    });
    navDrawerEl.appendChild(sessionBtn);

    navDrawerEl.appendChild(makeEl("div", "nav-divider"));

    var resetBtn = makeEl("button", "nav-btn nav-reset", "진도 초기화");
    resetBtn.addEventListener("click", function () {
      var ok = window.confirm("모든 진도를 초기화할까요? 되돌릴 수 없습니다.");
      if (!ok) return;
      window.ProgressStore.clear();
      progress = {};
      rerenderCurrentView();
      closeNav();
    });
    navDrawerEl.appendChild(resetBtn);
  }

  /* ----------------------- 저장 상태 / 인증 UI ----------------------- */

  function renderStorageStatus() {
    if (window.ProgressStore.isUsingMemory()) {
      statusEl.textContent = "주의: 진도 저장이 비활성화되어 있습니다. 새로고침 시 진도가 사라집니다.";
      statusEl.classList.add("is-visible");
    } else {
      statusEl.classList.remove("is-visible");
    }
  }

  function renderAuthArea() {
    if (!authEl) return;
    authEl.innerHTML = "";
    if (!window.ProgressStore.isFirebaseConfigured()) return;

    var user = window.ProgressStore.currentUser();
    if (user) {
      authEl.appendChild(makeEl("span", "auth-info", user.displayName || user.email));
      var out = makeEl("button", "auth-btn", "로그아웃");
      out.addEventListener("click", function () { window.ProgressStore.signOut(); });
      authEl.appendChild(out);
    } else {
      var inBtn = makeEl("button", "auth-btn auth-signin", "Google로 로그인 (기기 간 동기화)");
      inBtn.addEventListener("click", function () { window.ProgressStore.signIn(); });
      authEl.appendChild(inBtn);
    }
  }

  /* ------------------------------ 초기화 -------------------------- */

  function init() {
    if (!window.QUIZ_DATA || !Array.isArray(window.QUIZ_DATA.weeks)) {
      mainEl.textContent = "문제 데이터를 불러오지 못했습니다.";
      return;
    }

    phaseTitleEl.textContent = window.QUIZ_DATA.phaseTitle;
    renderStorageStatus();
    renderAuthArea();
    renderNav();
    rerenderCurrentView();

    // 드로어 토글
    if (navToggleEl) navToggleEl.addEventListener("click", openNav);
    if (navOverlayEl) navOverlayEl.addEventListener("click", closeNav);

    // Firebase 동기화 완료 후
    window.ProgressStore._onSyncComplete = function () {
      progress = window.ProgressStore.load();
      rerenderCurrentView();
      renderAuthArea();
    };
    window.ProgressStore.onAuthStateChanged(function () {
      renderAuthArea();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
