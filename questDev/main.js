const form = document.getElementById("question-form");
const nameInput = document.getElementById("name");
const questionInput= document.getElementById("question");
const categoryInput = document.getElementById("category");

// FUNCTIONALLITY - STORE ALL QUESTIONS IN ARRAY
// use eventlistner to listen for form submission
form.addEventListener("submit", function(event) {
 event.preventDefault(); // prevent the default form submission behavior
 const name= nameInput.value;
 const question= questionInput.value;
 const category= categoryInput.value;

 console.log("Name:", name);
 console.log("Question:", question);
 console.log("Category:", category);

//  An array  to store questions
    const newQuestions = {
        name: name,
        question: question,
        category: category
    };
    questions.push(newQuestions);
    console.log("New Question Added:", newQuestions);
    console.log("All Questions:", questions);

     // clear form fields after submit
  nameInput.value = "";
  questionInput.value = "";
  categoryInput.value = "";
}); //


//  FUNCTIONALITY - DISPLAY QUESTIONS BY CATEGORY
const questionsList = document.getElementById("questions-list");
const categoryButtons = document.querySelectorAll("#categories-container button");

const questions = [
  { name: "John", title: "React Basics", question: "What is JSX?", category: "frontend-development" },
  { name: "Ada", title: "Node Help", question: "How do I handle async errors?", category: "backend-development" },
  { name: "Chris", title: "Health Query", question: "Why is sleep important?", category: "health" },
  { name: "Tom", title: "AI Topic", question: "What is a neural network?", category: "ai-and-development" },
  { name: "Jane", title: "More React", question: "How do you use useEffect?", category: "frontend-development" },
  { name: "Sara", title: "JS Project", question: "How to manipulate the DOM?", category: "javascript-project" },
  { name: "Mike", title: "Backend Issue", question: "What is middleware?", category: "backend-development" },
  { name: "Lucy", title: "Healthy Living", question: "What are the benefits of meditation?", category: "health" },
  { name: "Sam", title: "AI Development", question: "What is machine learning?", category: "ai-and-development" },
  { name: "Nina", title: "JS Functions", question: "What are arrow functions?", category: "javascript-project" }
];

// Firstly, Loop through each button and add event listener
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    displayQuestionsByCategory(category);
  });
});

function displayQuestionsByCategory(category) {
  // Clear old questions
  questionsList.innerHTML = "";

  // Filter questions by category
  const filteredQuestions = questions.filter(q => q.category === category);

  // Add each question to the list
  filteredQuestions.forEach(q => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
      <strong>${q.title}</strong><br>
      ${q.question}<br>
      <em>Asked by ${q.name}</em>
      <button class="view-answer-button">View Answers</button>
      <button class="Answer-button" style="display:none;">Answer</button>
    `;
    questionsList.appendChild(listItem);
  });
}

// FUNCTIONALITY - SEARCH BAR (SEARCH FOR QUESTIONS BY TITLE OR KEYWORDS)
const searchBar= document.getElementById("search-bar");
// Add Functionality
function searchAndDisplayQuestions() {
    const query = searchBar.value.toLowerCase();
    const term = query.trim();
    // Clear current list 
    questionsList.innerHTML = "";
    // if search bar is empty, display all questions
    if (!term) {
        displayAllQuestions();
        return;
    }
    // Filter questions by search term in title or question
        const searchResult = questions.filter(q => {
        const titleMatch = (q.title || "").toLowerCase().includes(query);
        const questionMatch = (q.question || "").toLowerCase().includes(query);
        return titleMatch || questionMatch;
    });

        // If no results
  if (searchResult.length === 0) {
    const listItem = document.createElement("li");
    listItem.textContent = `No questions found for "${query}"`;
    questionsList.appendChild(listItem);
    return;
  }

  // Otherwise show matching results
  searchResult.forEach(q => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
      <strong>${q.title}</strong><br>
      ${q.question}<br>
      <em>Asked by ${q.name}</em>
      <div class="question-controls">
        <button class="view-answer-button">View Answers</button>
        <button class="Answer-button" style="display:none;">Answer</button>
      </div>
    `;
    questionsList.appendChild(listItem);
  });
}
searchBar.addEventListener('input', debounce(searchAndDisplayQuestions, 200));

// FUNCTIONALITY - MAKE THE ASK QUESTION BUTTON WORK
const askQuestionBtn = document.getElementById("search-button");
askQuestionBtn.addEventListener("click", function() {
  if (questionForm.style.display === "none" || questionForm.style.display === "") {
    questionForm.style.display = "block";
    questionForm.scrollIntoView({ behavior: "smooth" });
  } else {
    questionForm.style.display = "none";
  }
});

// FUNCTIONALITY - ONLINE USER
const onlineUsersList = document.getElementById("online-users-list");

// Array for online users
let onlineUsers = [
  { name: "John", image: "john.png" },
  { name: "Femi", image: "femi.png" },
  { name: "Temi", image: "temi.png" }
];

function displayOnlineUsers() {
  // To clear existing list
  onlineUsersList.innerHTML = "";

  // Loop through each user
  onlineUsers.forEach(user => {
    // Create a list item
    const li = document.createElement("li");

    // Create image
    const img = document.createElement("img");
    img.src = user.image;
    img.alt = `${user.name}'s avatar`;
    img.classList.add("user-avatar");

    // Create name
    const nameSpan = document.createElement("span");
    nameSpan.textContent = user.name;

    // Combine them
    li.appendChild(img);
    li.appendChild(nameSpan);

    // Add list item to the UL
    onlineUsersList.appendChild(li);
  });
}

// Call the function when page loads
displayOnlineUsers();
