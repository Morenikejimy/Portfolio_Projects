// Import the functions you need from the SDKs you need
import {initializeApp} from "firebase/app";
import {getDatabase} from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdQ8OFhbRwBgreD_Tr1IPMBqfc-Z2T3vs",
  authDomain: "feedback-widget-da1d2.firebaseapp.com",
  databaseURL: "https://feedback-widget-da1d2-default-rtdb.firebaseio.com",
  projectId: "feedback-widget-da1d2",
  storageBucket: "feedback-widget-da1d2.firebasestorage.app",
  messagingSenderId: "321622638380",
  appId: "1:321622638380:web:7dd66c819d6a0ebc64f689"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);