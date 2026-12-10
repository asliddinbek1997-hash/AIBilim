console.log("AUTH.JS ISHLADI");
import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "./firebase.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
console.log("FORMA TOPILDI:", authForm);
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");
const authError = document.getElementById("authError");
const authClose = document.getElementById("authClose");
const logoutBtn = document.getElementById("logoutBtn");
let isRegister = false;
let currentUser = null;

// Login va ro'yxatdan o'tish oynasini almashtirish
authSwitch.addEventListener("click", () => {
  isRegister = !isRegister;
  authError.textContent = "";

  if (isRegister) {
    authTitle.textContent = "Ro'yxatdan o'tish";
    authDescription.textContent = "BilimAI hisobingizni yarating.";
    authSubmit.textContent = "Ro'yxatdan o'tish";
    authSwitch.textContent = "Hisobingiz bormi? Kirish";
  } else {
    authTitle.textContent = "Hisobga kirish";
    authDescription.textContent = "BilimAI xizmatidan foydalanish uchun hisobingizga kiring.";
    authSubmit.textContent = "Kirish";
    authSwitch.textContent = "Hisobingiz yo'qmi? Ro'yxatdan o'tish";
  }
});

// Ro'yxatdan o'tish va login
authForm.addEventListener("submit", async (event) => {
    console.log("SUBMIT HODISASI ISHLADI");
   console.log("ISREGISTER:", isRegister);

  event.preventDefault();

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;

  authError.textContent = "";
  authSubmit.disabled = true;
  authSubmit.textContent = "Kuting...";

  try {
   let userCredential;

if (isRegister) {
  userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
} else {
  userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
}

const userRef = doc(db, "users", userCredential.user.uid);
const userSnapshot = await getDoc(userRef);

if (!userSnapshot.exists()) {
  console.log("Firestore bazasiga saqlash boshlandi...");

  await setDoc(userRef, {
    email: userCredential.user.email,
    name: userCredential.user.email.split("@")[0],
    grade: "",
    createdAt: new Date().toISOString()
  });

  console.log("Firestore bazasiga saqlandi!");
}
  } catch (error) {
    console.error("Firebase xatosi:", error);
    const errors = {
      "auth/email-already-in-use": "Bu email avval ro'yxatdan o'tgan.",
      "auth/invalid-email": "Email manzil noto'g'ri.",
      "auth/weak-password": "Parol juda oddiy. Kamida 6 ta belgi kiriting.",
      "auth/invalid-credential": "Email yoki parol noto'g'ri.",
      "auth/network-request-failed": "Internet aloqasini tekshiring."
    };

    authError.textContent =
      errors[error.code] || "Xatolik yuz berdi. Qayta urinib ko'ring.";
  } finally {
    authSubmit.disabled = false;
    authSubmit.textContent = isRegister ? "Ro'yxatdan o'tish" : "Kirish";
  }
});
// Hisobdan chiqish
logoutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    alert("Hisobdan chiqishda xatolik yuz berdi.");
  }
});
// Foydalanuvchi holatini kuzatish
onAuthStateChanged(auth, (user) => {
  currentUser = user;

  if (user) {
    authModal.classList.remove("show");
    authClose.style.display = "block";
    logoutBtn.hidden = false;

    const name = user.email.split("@")[0];

    document.getElementById("sideName").textContent = name;
    document.getElementById("welcomeName").textContent = name;
  } else {
    authModal.classList.add("show");
    authClose.style.display = "none";
    logoutBtn.hidden = true;
  }
});

// Oynani yopish
authClose.addEventListener("click", () => {
  if (currentUser) {
    authModal.classList.remove("show");
  }
});
