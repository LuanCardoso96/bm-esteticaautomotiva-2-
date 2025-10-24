import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";
import {
  initializeAuth,
  browserPopupRedirectResolver,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCFSjgHBjN-h02GlNTPZRTm6Z_je0sNj1s",
  authDomain: "bmnecocar.web.app",
  projectId: "bmnecocar",
  storageBucket: "bmnecocar.firebasestorage.app",
  messagingSenderId: "731787802375",
  appId: "1:731787802375:web:be8da946796f07dac137a2",
  measurementId: "G-PM2PPS562T"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const storage = getStorage(app);

// 🔒 Auth com fallback completo para mobile/PWA
const auth = initializeAuth(app, {
  persistence: [
    indexedDBLocalPersistence,
    browserLocalPersistence,
    browserSessionPersistence
  ],
  popupRedirectResolver: browserPopupRedirectResolver
});

// Log do estado de autenticação
onAuthStateChanged(auth, (user) => {
  console.log("🔗 Auth State:", user ? `Usuário logado: ${user.email}` : "Nenhum usuário");
});

export { app, analytics, auth, db, storage };