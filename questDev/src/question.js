// FIREBASE IMPORTS
import { auth, logoutUser } from "./firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

import { db, storage } from "./firebase-config.js";
import { 
  doc, getDoc, addDoc, collection, onSnapshot, query, orderBy, serverTimestamp 
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";


// ELEMENTS
const currentUserEl = document.getElementById("current-user");
const logoutBtn = document.getElementById("logout-btn");
const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers-container");
const answerForm = document.getElementById("answer-form");


// SHOW CURRENT USER
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html";
  } else {
    currentUserEl.textContent = user.email;
  }
});

// LOGOUT
logoutBtn.addEventListener("click", async () => {
  await logoutUser();
  window.location.href = "index.html";
});


// -------------------------------
// GET QUESTION ID FROM URL
// -------------------------------
const params = new URLSearchParams(window.location.search);
const questionId = params.get("id");

if (!questionId) {
  alert("Invalid question ID");
  window.location.href = "home.html";
}


// -------------------------------
// FETCH AND DISPLAY QUESTION
// -------------------------------
async function loadQuestion() {
  const qRef = doc(db, "questions", questionId);
  const qSnap = await getDoc(qRef);

  if (!qSnap.exists()) {
    questionContainer.innerHTML = "<p>Question not found.</p>";
    return;
  }

  const data = qSnap.data();

  let html = `
    <h3>${data.title}</h3>
    <p>${data.body}</p>
    <p>Topic: ${data.topic}</p>
  `;

  // Images
  if (data.images?.length) {
    html += "<div>";
    data.images.forEach(url => {
      html += `<img src="${url}" width="200"> <br>`;
    });
    html += "</div>";
  }

  // Video
  if (data.video) {
    html += `
      <video width="300" controls>
        <source src="${data.video}">
      </video>
    `;
  }

  questionContainer.innerHTML = html;
}

loadQuestion();


// -------------------------------
// REALTIME ANSWERS
// -------------------------------
const answersQuery = query(
  collection(db, "questions", questionId, "answers"),
  orderBy("createdAt", "desc")
);

onSnapshot(answersQuery, (snapshot) => {
  answersContainer.innerHTML = "";

  snapshot.forEach((doc) => {
    const data = doc.data();

    let ansHTML = `
      <div>
        <p>${data.body}</p>
        <p>By: ${data.userId}</p>
    `;

    // Images
    if (data.images?.length) {
      data.images.forEach(url => {
        ansHTML += `<img src="${url}" width="200"><br>`;
      });
    }

    // Video
    if (data.video) {
      ansHTML += `
        <video width="300" controls>
          <source src="${data.video}">
        </video>
      `;
    }

    ansHTML += "<hr></div>";

    answersContainer.innerHTML += ansHTML;
  });
});


// -------------------------------
// UPLOAD FILE FUNCTION
// -------------------------------
async function uploadFile(folder, file) {
  const fileRef = ref(storage, `${folder}/${Date.now()}-${file.name}`);
  await uploadBytes(fileRef, file);
  return await getDownloadURL(fileRef);
}


// -------------------------------
// SUBMIT ANSWER
// -------------------------------
answerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const body = document.getElementById("answer-body").value;
  const imageFiles = document.getElementById("answer-images").files;
  const videoFile = document.getElementById("answer-video").files[0];

  // VALIDATIONS
  if (imageFiles.length > 3) {
    alert("You can upload max 3 images");
    return;
  }

  if (videoFile && videoFile.size > 10 * 1024 * 1024) {
    alert("Video must be less than 10MB");
    return;
  }

  // UPLOAD IMAGES
  let imageUrls = [];
  for (let img of imageFiles) {
    const url = await uploadFile("answer-images", img);
    imageUrls.push(url);
  }

  // UPLOAD VIDEO
  let videoUrl = null;
  if (videoFile) {
    videoUrl = await uploadFile("answer-videos", videoFile);
  }

  // SAVE TO FIRESTORE
  await addDoc(collection(db, "questions", questionId, "answers"), {
    body,
    images: imageUrls,
    video: videoUrl,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp()
  });

  alert("Answer posted!");

  answerForm.reset();
});
