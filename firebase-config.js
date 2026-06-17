/*
 * firebase-config.js
 * Firebase 프로젝트 설정. 아래 값을 본인 Firebase 프로젝트 설정으로 교체하세요.
 *
 * 설정 방법:
 *  1. https://console.firebase.google.com → 새 프로젝트 생성
 *  2. 프로젝트 설정 → 웹 앱 추가 → 아래 config 값 복사
 *  3. Authentication → Google 로그인 활성화
 *  4. Firestore Database → 데이터베이스 만들기 (프로덕션 모드)
 *  5. Firestore 규칙 탭에 아래 붙여넣기:
 *
 *     rules_version = '2';
 *     service cloud.firestore {
 *       match /databases/{database}/documents {
 *         match /users/{uid}/progress/{doc} {
 *           allow read, write: if request.auth.uid == uid;
 *         }
 *       }
 *     }
 *
 * 주의: 웹 API 키는 공개해도 안전합니다 (Firebase 보안 규칙으로 보호).
 */

window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
