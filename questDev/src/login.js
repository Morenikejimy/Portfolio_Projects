import { login, signup, loginWithGithub, onAuthChange } from './firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

const db = getFirestore();
const storage = getStorage();

// Redirect if already logged in
onAuthChange(user => {
  if (user) {
    window.location.href = "index.html";
  }
});

// Email login
document.getElementById("login-form").addEventListener("submit", async (e) => {
 e.preventDefault();
 const email = document.getElementById("email").value;
 const password = document.getElementById("password").value;
  try {
    await login(email, password);
  } catch (err) {
    alert(err.message);
  }
});

// SIGNUP
document.getElementById("signup-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  try {
    await signup(email, password);
    alert("Account created! You can log in now.");
  } catch (err) {
    alert(err.message);
  }
});

// TOGGLE SIGNUP FORM
document.getElementById("show-signup").addEventListener("click", () => {
  document.getElementById("signup-form").classList.toggle("hidden");
});

// GITHUB LOGIN
document.getElementById("github-login").addEventListener("click", async () => {
  try {
    const user = await loginWithGithub();
    console.log(user);
    window.location.href = "home.html";
  } catch (err) {
    alert(err.message);
  }
});
