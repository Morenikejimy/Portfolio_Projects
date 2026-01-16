// Import what you need
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";


// Your config
const firebaseConfig = {
  apiKey: "AIzaSyBxxwN5DY9Qr3V_woXSUKXPOeSlGn0DsiI",
  authDomain: "question-and-answer-webs-d0683.firebaseapp.com",
  databaseURL: "https://question-and-answer-webs-d0683-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "question-and-answer-webs-d0683",
  storageBucket: "question-and-answer-webs-d0683.firebasestorage.app",
  messagingSenderId: "109395973759",
  appId: "1:109395973759:web:af62d6742c704f2b2c914a",
  measurementId: "G-S8TFXM8H5W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const githubProvider = new GithubAuthProvider();

// Realtime Database
export const db = getDatabase(app);

// Storage
export const storage = getStorage(app);

export default app;