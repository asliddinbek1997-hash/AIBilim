import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBg83UwtF0d9_iT_urcuLrlqAUqrcRfsAc",
  authDomain: "bilimai-77a03.firebaseapp.com",
  projectId: "bilimai-77a03",
  storageBucket: "bilimai-77a03.firebasestorage.app",
  messagingSenderId: "516467512643",
  appId: "1:516467512643:web:46d0e66ec544739ba08bf6",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};