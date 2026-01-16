import { auth, githubProvider } from './firebase.js';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js';

// ----- SIGNUP -----
export async function signup(email, password) {
  return await createUserWithEmailAndPassword(auth, email, password);
}

// ----- LOGIN -----
export async function login(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

// ----- LOGOUT -----
export async function logout() {
  return await auth.signOut();
}

// ----- AUTH STATE LISTENER -----
export function onAuthChange(callback) {
  onAuthStateChanged(auth, callback);
}

// ----- GITHUB LOGIN -----
export async function loginWithGithub() {
  const result = await signInWithPopup(auth, githubProvider);
  return result.user;
}
