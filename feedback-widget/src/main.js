import {push, ref} from "firebase/database"
import {db} from "./firebase-config.js"


const submitBtn = document.getElementById("submit-feedback");
const feedbackText = document.getElementById("feedback-text");

submitBtn.addEventListener("click", () => {
  const text = feedbackText.value.trim();

   if (!text) {
    alert("Please write something!");
    return;
  }

  push(ref(db, "feedbacks"), {
    message: text,
    timestamp: Date.now()
  });

  alert("Thanks for your feedback!");
  feedbackText.value = "";
});

