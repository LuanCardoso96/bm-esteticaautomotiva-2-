// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFSjgHBjN-h02GlNTPZRTm6Z_je0sNj1s",
  authDomain: "bmnecocar.firebaseapp.com",
  projectId: "bmnecocar",
  storageBucket: "bmnecocar.firebasestorage.app",
  messagingSenderId: "731787802375",
  appId: "1:731787802375:web:be8da946796f07dac137a2",
  measurementId: "G-PM2PPS562T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };

