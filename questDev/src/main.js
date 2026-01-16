// import firebase Auth
import { auth, logoutUser } from "./firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import { db, storage } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

// NAVBAR ELEMENTS
const topicsBtn = document.getElementById("topics-btn");
const topicsMenu = document.getElementById("topics-menu");
const topicsList = document.getElementById("topics-list");
const logoutBtn = document.getElementById("logout-btn");
const currentUserEl = document.getElementById("current-user");

// ASK MODAL ELEMENTS
const askBtn = document.getElementById("ask-btn");
const askModal = document.getElementById("ask-modal");
const closeAskModalBtn = document.getElementById("close-ask-modal");
const askForm = document.getElementById("ask-form");

// SHOW CURRENT USER
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUserEl.textContent = user.email || "User";
  } else {
    window.location.href = "index.html"; // redirect if logged out
  }
});

// LOGOUT USER
logoutBtn.addEventListener("click", async () => {
  await logoutUser();
  window.location.href = "index.html";
});

// TOGGLE TOPICS MENU
topicsBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  topicsMenu.classList.toggle("hidden");
});

// CLOSE TOPICS MENU IF CLICKING OUTSIDE
document.addEventListener("click", (e) => {
  if (!topicsBtn.contains(e.target) && !topicsMenu.contains(e.target)) {
    topicsMenu.classList.add("hidden");
  }
});

// WHEN USER SELECTS A TOPIC
topicsList.addEventListener("click", (e) => {
  const topic = e.target.dataset.topic;
  if (topic) {
    window.location.href = `topics.html?topic=${topic}`;
  }
});

// ------------------- ASK QUESTION MODAL -------------------
// Show modal
askBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  askModal.style.display = "block";
});

// Close modal
closeAskModalBtn.addEventListener("click", () => {
  askModal.style.display = "none";
  askForm.reset();
});

// Close modal if clicking outside
document.addEventListener("click", (e) => {
  if (!askModal.contains(e.target) && e.target !== askBtn) {
    askModal.style.display = "none";
  }
});

// ------------------- QUESTION SUBMISSION -------------------
async function uploadFileStorage(folder, file) {
  const fileRef = ref(storage, `${folder}/${Date.now()}-${file.name}`);
  await uploadBytes(fileRef, file);
  return await getDownloadURL(fileRef);
}

function validateImages(files) {
  if (files.length > 3) {
    alert("Maximum 3 images allowed.");
    return false;
  }
  for (let f of files) {
    if (f.size > 6 * 1024 * 1024) {
      alert("Each image must be <6MB.");
      return false;
    }
  }
  return true;
}

function validateVideo(file) {
  if (!file) return true;
  if (file.size > 10 * 1024 * 1024) {
    alert("Video must be <10MB.");
    return false;
  }
  return true;
}

// Handle question submit
askForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const topic = document.getElementById("question-topic").value;
  const title = document.getElementById("question-title").value;
  const body = document.getElementById("question-body").value;
  const codeSnippet = document.getElementById("code-snippet").value;
  const imageFiles = document.getElementById("image-input").files;
  const videoFile = document.getElementById("video-input").files[0];

  if (!validateImages(imageFiles) || !validateVideo(videoFile)) return;

  try {
    // Upload images
    let imageUrls = [];
    for (let f of imageFiles) {
      const url = await uploadFileStorage("question-images", f);
      imageUrls.push(url);
    }

    // Upload video
    let videoUrl = null;
    if (videoFile) {
      videoUrl = await uploadFileStorage("question-videos", videoFile);
    }

    // Save question in Firestore
    await addDoc(collection(db, "questions"), {
      topic,
      title,
      body,
      codeSnippet,
      images: imageUrls,
      video: videoUrl,
      userId: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });

    alert("Question posted!");
    askForm.reset();
    askModal.style.display = "none";

  } catch (err) {
    console.error(err);
    alert("Error posting question.");
  }
});

// ------------------- REALTIME QUESTION FEED -------------------
const feedContainer = document.getElementById("questions-feed"); // you need to add <div id="questions-feed"></div> in home.html

const qCollection = collection(db, "questions");
const qQuery = query(qCollection, orderBy("createdAt", "desc"));

onSnapshot(qQuery, (snapshot) => {
  feedContainer.inner
  HTML = ""; // clear previous feed
  snapshot.forEach((doc) => {
    const data = doc.data();
    const questionEl = document.createElement("div");

    // question structure
    questionEl.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.body}</p>
      <pre>${data.codeSnippet || ""}</pre>
      <p>Topic: ${data.topic}</p>
      <p>Asked by: ${data.userId}</p>
      <button class="answer-btn" data-id="${doc.id}">Answer</button>
    `;

    feedContainer.appendChild(questionEl);

    // ⭐ NEWLY ADDED — Makes entire question clickable
    questionEl.addEventListener("click", () => {
      window.location.href = `question.html?id=${doc.id}`;
    });
  });

  // Add answer button handlers (to open question detail page)
  document.querySelectorAll(".answer-btn").forEach(btn => {
    btn.addEventListener("click", (event) => {

      event.stopPropagation(); // ⭐ Prevent parent click

      const questionId = btn.dataset.id;
      window.location.href = `question.html?id=${questionId}`;
    });
  });
});
