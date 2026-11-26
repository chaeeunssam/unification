/* ===== 선생님 설정 파일 =====
   이 파일만 고치면 됩니다. index.html을 새로 바꿔 올려도 이 파일은 그대로 둡니다. */
window.APP_CONFIG = {

  // Firebase 설정값 (바꾸지 마세요)
  firebase: {
    apiKey: "AIzaSyCf4WLdsWHY10_I0AGQtsRdxHNAOlBKQbM",
    authDomain: "unification-class.firebaseapp.com",
    projectId: "unification-class",
    storageBucket: "unification-class.firebasestorage.app",
    messagingSenderId: "970642369649",
    appId: "1:970642369649:web:34ba5529110daa4d2abfd0"
  },

  // 선생님 구글 계정 이메일 — 따옴표 안에 적으세요 (Firebase 보안 규칙의 이메일과 같아야 함)
  teacherEmail: "kce13231323@gmail.com",

  // 반 목록 — id는 c + 숫자로 두고, name만 바꾸세요
  classes: [
    { id: "c1", name: "1반" },
    { id: "c2", name: "2반" },
    { id: "c3", name: "3반" }
  ]
};
