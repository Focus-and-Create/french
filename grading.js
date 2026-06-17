/*
 * grading.js
 * 채점 관련 순수 함수. DOM에 의존하지 않음.
 */

(function (global) {
  "use strict";

  function normalizeApostrophes(str) {
    return str.replace(/[‘’ʼ´`]/g, "'");
  }

  function normalizeAnswer(raw) {
    if (raw === null || raw === undefined) return "";
    var s = String(raw);
    s = s.trim();
    s = s.toLowerCase();
    s = normalizeApostrophes(s);
    s = s.replace(/\s+/g, " ");
    return s;
  }

  function stripDiacritics(str) {
    return str.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function toAcceptedList(answer) {
    if (Array.isArray(answer)) return answer;
    return [answer];
  }

  function gradeAnswer(userRaw, accepted) {
    var user = normalizeAnswer(userRaw);

    if (user === "") {
      return { correct: false, isEmpty: true, accentNearMiss: false };
    }

    var list = toAcceptedList(accepted).map(normalizeAnswer);

    if (list.indexOf(user) !== -1) {
      return { correct: true, isEmpty: false, accentNearMiss: false };
    }

    var userBare = stripDiacritics(user);
    var nearMiss = list.some(function (a) {
      return stripDiacritics(a) === userBare;
    });

    return { correct: false, isEmpty: false, accentNearMiss: nearMiss };
  }

  global.Grading = {
    normalizeAnswer: normalizeAnswer,
    stripDiacritics: stripDiacritics,
    gradeAnswer: gradeAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
