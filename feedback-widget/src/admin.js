import { db } from "./firebase-config.js";
import { ref, onValue } from "firebase/database";

const feedbackList = document.getElementById("feedbackList");

const feedbackRef = ref(db, "feedback");

onValue(feedbackRef, (snapshot) => {
  feedbackList.innerHTML = "";

  const data = snapshot.val();

  if (!data) {
    feedbackList.innerHTML = "<li>No feedback yet.</li>";
    return;
  }

  Object.keys(data).forEach((id) => {
    const item = data[id];

    const li = document.createElement("li");
    li.textContent = `${item.text} — ${new Date(item.createdAt).toLocaleString()}`;

    feedbackList.appendChild(li);
  });
});
