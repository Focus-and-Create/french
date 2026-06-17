/*
 * test-grading.js — grading.js 단위 테스트
 */

(function () {
  "use strict";

  var results = [];

  function assertEqual(name, actual, expected) {
    var pass = actual === expected;
    results.push({ name: name, pass: pass, detail: pass ? "" : "기대값 " + JSON.stringify(expected) + " / 실제 " + JSON.stringify(actual) });
  }

  function assertResult(name, actual, expected) {
    var keys = Object.keys(expected);
    var pass = keys.every(function (k) { return actual[k] === expected[k]; });
    results.push({ name: name, pass: pass, detail: pass ? "" : "기대 " + JSON.stringify(expected) + " / 실제 " + JSON.stringify(actual) });
  }

  var G = window.Grading;

  assertEqual("normalize: 앞뒤 공백 제거", G.normalizeAnswer("  bonjour  "), "bonjour");
  assertEqual("normalize: 대문자 -> 소문자", G.normalizeAnswer("Bonjour"), "bonjour");
  assertEqual("normalize: 연속 공백 축소", G.normalizeAnswer("au  revoir"), "au revoir");
  assertEqual("normalize: 곱슬따옴표 -> 직선", G.normalizeAnswer("l’eau"), "l'eau");
  assertEqual("normalize: null 방어", G.normalizeAnswer(null), "");
  assertEqual("normalize: undefined 방어", G.normalizeAnswer(undefined), "");
  assertEqual("normalize: 악센트 보존", G.normalizeAnswer("Été"), "été");

  assertEqual("strip: 악센트 제거", G.stripDiacritics("étudiante"), "etudiante");
  assertEqual("strip: 여러 악센트", G.stripDiacritics("à é ê î"), "a e e i");

  assertResult("grade: 정확 일치", G.gradeAnswer("suis", "suis"), { correct: true, isEmpty: false, accentNearMiss: false });
  assertResult("grade: 대문자+공백도 정답", G.gradeAnswer("  Suis ", "suis"), { correct: true, accentNearMiss: false });
  assertResult("grade: 악센트 정확 일치", G.gradeAnswer("étudiante", "étudiante"), { correct: true, accentNearMiss: false });
  assertResult("grade: 악센트만 틀림 near-miss", G.gradeAnswer("etudiante", "étudiante"), { correct: false, accentNearMiss: true });
  assertResult("grade: 빈 입력", G.gradeAnswer("", "suis"), { correct: false, isEmpty: true, accentNearMiss: false });
  assertResult("grade: 공백만 입력", G.gradeAnswer("   ", "suis"), { correct: false, isEmpty: true });
  assertResult("grade: 완전 오답", G.gradeAnswer("est", "suis"), { correct: false, isEmpty: false, accentNearMiss: false });
  assertResult("grade: 복수 정답(첫째)", G.gradeAnswer("le cuisinier", ["le cuisinier", "la cuisinière"]), { correct: true });
  assertResult("grade: 복수 정답(둘째)", G.gradeAnswer("la cuisinière", ["le cuisinier", "la cuisinière"]), { correct: true });
  assertResult("grade: 곱슬따옴표 정답", G.gradeAnswer("l’eau", "l'eau"), { correct: true });

  function render() {
    var root = document.getElementById("test-results");
    var passCount = results.filter(function (r) { return r.pass; }).length;
    var summary = document.createElement("p");
    summary.className = "test-summary " + (passCount === results.length ? "all-pass" : "has-fail");
    summary.textContent = "통과 " + passCount + " / 전체 " + results.length;
    root.appendChild(summary);
    results.forEach(function (r) {
      var line = document.createElement("div");
      line.className = "test-line " + (r.pass ? "pass" : "fail");
      line.textContent = (r.pass ? "[PASS] " : "[FAIL] ") + r.name + (r.detail ? " — " + r.detail : "");
      root.appendChild(line);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
