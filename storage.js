/*
 * storage.js
 * 진도 저장소. localStorage + Firebase Firestore 이중 저장.
 * Firebase 미설정/비로그인 시 localStorage로 자동 폴백.
 */

(function (global) {
  "use strict";

  var STORAGE_KEY = "fr_a1a2_progress_v1";
  var memoryFallback = {};
  var usingMemory = false;

  /* ---------- localStorage 유틸 ---------- */

  function isLocalStorageAvailable() {
    try {
      var probe = "__ls_probe__";
      global.localStorage.setItem(probe, "1");
      global.localStorage.removeItem(probe);
      return true;
    } catch (e) { return false; }
  }

  usingMemory = !isLocalStorageAvailable();

  function lsLoad() {
    if (usingMemory) return memoryFallback[STORAGE_KEY] || {};
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return (parsed && typeof parsed === "object") ? parsed : {};
    } catch (e) { return {}; }
  }

  function lsSave(obj) {
    if (usingMemory) { memoryFallback[STORAGE_KEY] = obj; return true; }
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      return true;
    } catch (e) {
      usingMemory = true;
      memoryFallback[STORAGE_KEY] = obj;
      return false;
    }
  }

  function lsClear() {
    memoryFallback[STORAGE_KEY] = {};
    if (!usingMemory) {
      try { global.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* 무시 */ }
    }
  }

  /* ---------- Firebase ---------- */

  var db = null;
  var currentUser = null;
  var authStateListeners = [];

  function isFirebaseConfigured() {
    var cfg = global.FIREBASE_CONFIG;
    return cfg && cfg.apiKey && cfg.apiKey !== "YOUR_API_KEY";
  }

  function initFirebase() {
    if (!isFirebaseConfigured()) return;
    if (typeof firebase === "undefined") return;

    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(global.FIREBASE_CONFIG);
      }
      db = firebase.firestore();

      firebase.auth().onAuthStateChanged(function (user) {
        currentUser = user;
        authStateListeners.forEach(function (fn) { fn(user); });

        if (user) {
          // 로그인 시: Firestore → localStorage 병합 (클라우드 우선)
          firestoreLoad(function (cloudData) {
            if (cloudData && Object.keys(cloudData).length > 0) {
              lsSave(cloudData);
            } else {
              // 클라우드가 비어있으면 로컬 → 클라우드 업로드
              var local = lsLoad();
              if (Object.keys(local).length > 0) {
                firestoreSave(local, function () {});
              }
            }
            // auth 상태 변화 후 앱 갱신 요청
            if (global.ProgressStore._onSyncComplete) {
              global.ProgressStore._onSyncComplete();
            }
          });
        }
      });
    } catch (e) {
      console.warn("Firebase init failed:", e);
    }
  }

  function userDocRef() {
    if (!db || !currentUser) return null;
    return db.collection("users").doc(currentUser.uid).collection("progress").doc("data");
  }

  function firestoreLoad(callback) {
    var ref = userDocRef();
    if (!ref) { callback(null); return; }
    ref.get().then(function (snap) {
      callback(snap.exists ? (snap.data().progress || {}) : {});
    }).catch(function () { callback(null); });
  }

  function firestoreSave(obj, callback) {
    var ref = userDocRef();
    if (!ref) { callback(false); return; }
    ref.set({ progress: obj }).then(function () { callback(true); }).catch(function () { callback(false); });
  }

  /* ---------- 공개 API ---------- */

  function load() {
    return lsLoad();
  }

  function save(obj) {
    var ok = lsSave(obj);
    if (currentUser && db) {
      firestoreSave(obj, function () {});
    }
    return ok;
  }

  function clear() {
    lsClear();
    if (currentUser && db) {
      firestoreSave({}, function () {});
    }
  }

  function signIn() {
    if (typeof firebase === "undefined" || !isFirebaseConfigured()) return;
    var provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).catch(function (e) {
      console.warn("signIn failed:", e);
    });
  }

  function signOut() {
    if (typeof firebase === "undefined") return;
    firebase.auth().signOut();
  }

  function onAuthStateChanged(fn) {
    authStateListeners.push(fn);
    // 이미 알려진 상태가 있으면 즉시 호출
    if (currentUser !== null || !isFirebaseConfigured()) {
      fn(currentUser);
    }
  }

  // Firebase SDK 로드 후 초기화 (index.html 에서 SDK 로드 완료 후 호출)
  global.ProgressStore = {
    load: load,
    save: save,
    clear: clear,
    signIn: signIn,
    signOut: signOut,
    onAuthStateChanged: onAuthStateChanged,
    isUsingMemory: function () { return usingMemory; },
    isFirebaseConfigured: isFirebaseConfigured,
    currentUser: function () { return currentUser; },
    _onSyncComplete: null, // app.js가 주입
    _init: initFirebase
  };

})(typeof window !== "undefined" ? window : globalThis);
