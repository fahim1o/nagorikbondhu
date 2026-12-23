/* =========================================================
   FIREBASE CONFIGURATION (NagorikBondhu)
   Compat v10 setup for static HTML/JS + Vercel
   ========================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyCHmRHx7e8ipmXghO4ud-mDkg56cn7P3fk",
  authDomain: "nagorikbondhu.firebaseapp.com",
  projectId: "nagorikbondhu",
  storageBucket: "nagorikbondhu.firebasestorage.app",
  messagingSenderId: "256865480964",
  appId: "1:256865480964:web:0b3c8cb5e24f8c5f322051",
  measurementId: "G-YVMMJPH3DH"
};

window.IS_FIREBASE_CONFIGURED =
  Boolean(firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("YOUR_"));

window.fbAuth = null;
window.fbDb = null;

if (window.IS_FIREBASE_CONFIGURED && typeof firebase !== "undefined") {
  try {
    firebase.initializeApp(firebaseConfig);
    window.fbAuth = firebase.auth();
    window.fbDb = firebase.firestore();
    console.log("Firebase connected successfully.");
  } catch (err) {
    console.error("Firebase init error:", err);
    window.IS_FIREBASE_CONFIGURED = false;
  }
} else {
  console.warn("Firebase config not set yet. Running in LocalStorage fallback mode.");
}
