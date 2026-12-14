const defaultFlashcards = [
    { question: "What is Python?", answer: "Python is a high-level programming language." },
    { question: "What is Java?", answer: "Java is an object-oriented programming language." },
    { question: "What is OOP?", answer: "OOP stands for Object-Oriented Programming." },
    { question: "What is Encapsulation?", answer: "Encapsulation means wrapping data and methods into a single unit." },
    { question: "What is Inheritance?", answer: "Inheritance allows one class to acquire properties of another class." },
    { question: "What is Polymorphism?", answer: "Polymorphism means one thing having many forms." },
    { question: "What is Abstraction?", answer: "Abstraction means hiding implementation details." },
    { question: "What is an Array?", answer: "An array stores multiple elements of the same type." },
    { question: "What is a Linked List?", answer: "A linked list is a collection of nodes connected using links." },
    { question: "What is a Stack?", answer: "A stack follows LIFO: Last In, First Out." },
    { question: "What is a Queue?", answer: "A queue follows FIFO: First In, First Out." },
    { question: "What is a Binary Tree?", answer: "A binary tree is a tree where each node has at most two children." },
    { question: "What is an Algorithm?", answer: "An algorithm is a step-by-step procedure to solve a problem." },
    { question: "What is Time Complexity?", answer: "Time complexity describes how running time grows with input size." },
    { question: "What is Recursion?", answer: "Recursion is when a function calls itself." },
    { question: "What is DBMS?", answer: "DBMS stands for Database Management System." },
    { question: "What is SQL?", answer: "SQL stands for Structured Query Language." },
    { question: "What is a Primary Key?", answer: "A primary key uniquely identifies each record in a table." },
    { question: "What is a Foreign Key?", answer: "A foreign key connects two tables in a database." },
    { question: "What is Normalization?", answer: "Normalization organizes database tables to reduce duplication." },
    { question: "What is an Operating System?", answer: "An operating system manages computer hardware and software." },
    { question: "What is RAM?", answer: "RAM is temporary memory used while programs are running." },
    { question: "What is ROM?", answer: "ROM is non-volatile memory." },
    { question: "What is an IP Address?", answer: "An IP address identifies a device on a network." },
    { question: "What is HTTP?", answer: "HTTP is a protocol used for communication between browsers and servers." },
    { question: "What is an API?", answer: "API allows software applications to communicate." },
    { question: "What is Git?", answer: "Git is a version control system." },
    { question: "What is GitHub?", answer: "GitHub is an online platform used to store and share code." },
    { question: "What is Cloud Computing?", answer: "Cloud computing provides computing services over the internet." },
    { question: "What is Artificial Intelligence?", answer: "AI enables machines to perform tasks that normally require human intelligence." }
];

// Load saved flashcards and preserve old cards
let flashcards;
let savedVersion = localStorage.getItem("flashcardsVersion");

if (savedVersion !== "2") {
    let oldCards = [];

    try {
        oldCards = JSON.parse(localStorage.getItem("flashcards")) || [];
    } catch (error) {
        oldCards = [];
    }

    let cardMap = new Map();

    defaultFlashcards.forEach(card => {
        cardMap.set(card.question.toLowerCase(), card);
    });

    oldCards.forEach(card => {
        cardMap.set(card.question.toLowerCase(), card);
    });

    flashcards = Array.from(cardMap.values());

    localStorage.setItem("flashcards", JSON.stringify(flashcards));
    localStorage.setItem("flashcardsVersion", "2");

} else {
    flashcards = JSON.parse(localStorage.getItem("flashcards")) || defaultFlashcards;
}

let currentIndex = 0;


// FLASHCARD FUNCTIONS

function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function displayCard() {
    let question = document.getElementById("question");
    let answer = document.getElementById("answer");
    let count = document.getElementById("cardCount");

    if (flashcards.length === 0) {
        question.innerText = "No Flashcards Available";
        answer.innerText = "Add a new flashcard to get started.";
        answer.classList.remove("hidden");
        count.innerText = "No Cards";
        return;
    }

    question.innerText = flashcards[currentIndex].question;
    answer.innerText = flashcards[currentIndex].answer;

    count.innerText = `Card ${currentIndex + 1} of ${flashcards.length}`;

    answer.classList.add("hidden");
}

function toggleAnswer() {
    if (flashcards.length === 0) return;

    document.getElementById("answer").classList.toggle("hidden");
}

function nextCard() {
    if (flashcards.length === 0) return;

    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    displayCard();
}

function previousCard() {
    if (flashcards.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {
    let question = document.getElementById("newQuestion").value.trim();
    let answer = document.getElementById("newAnswer").value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({ question, answer });

    currentIndex = flashcards.length - 1;

    saveCards();
    displayCard();

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    alert("Flashcard Added Successfully!");
}

function editCard() {
    if (flashcards.length === 0) return;

    let newQuestion = prompt("Enter new question:", flashcards[currentIndex].question);

    if (newQuestion === null || newQuestion.trim() === "") return;

    let newAnswer = prompt("Enter new answer:", flashcards[currentIndex].answer);

    if (newAnswer === null || newAnswer.trim() === "") return;

    flashcards[currentIndex].question = newQuestion.trim();
    flashcards[currentIndex].answer = newAnswer.trim();

    saveCards();
    displayCard();

    alert("Flashcard Updated Successfully!");
}

function deleteCard() {
    if (flashcards.length === 0) return;

    if (!confirm("Are you sure you want to delete this flashcard?")) return;

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = Math.max(0, flashcards.length - 1);
    }

    saveCards();
    displayCard();

    alert("Flashcard Deleted Successfully!");
}


// QUIZ QUESTIONS

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "HyperTool Markup Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used to style web pages?",
        options: ["Java", "CSS", "Python", "C"],
        answer: 1
    },
    {
        question: "Which language adds functionality to websites?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "What does DBMS stand for?",
        options: [
            "Database Management System",
            "Data Basic Management Software",
            "Digital Base Management System",
            "Database Machine System"
        ],
        answer: 0
    },
    {
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Stack", "Array", "Tree"],
        answer: 1
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Tree", "Queue", "Graph"],
        answer: 2
    },
    {
        question: "Which key uniquely identifies a database record?",
        options: ["Foreign Key", "Primary Key", "Candidate Key", "Alternate Key"],
        answer: 1
    },
    {
        question: "What is the full form of CPU?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which of these is a programming language?",
        options: ["Chrome", "Python", "Windows", "Google"],
        answer: 1
    },
    {
        question: "What does AI stand for?",
        options: [
            "Automatic Internet",
            "Artificial Intelligence",
            "Advanced Information",
            "Applied Internet"
        ],
        answer: 1
    }
];

let quizIndex = 0;
let score = 0;
let hasAnswered = false;


// START QUIZ

function startQuiz() {
    if (quizQuestions.length === 0) return;

    quizIndex = 0;
    score = 0;
    hasAnswered = false;

    document.getElementById("flashcardSection").classList.add("hidden");
    document.getElementById("quizSection").classList.remove("hidden");

    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizProgress").classList.remove("hidden");
    document.getElementById("quizQuestion").classList.remove("hidden");
    document.getElementById("optionsContainer").classList.remove("hidden");
    document.getElementById("nextQuizButton").classList.remove("hidden");

    showQuizQuestion();
}


// DISPLAY QUESTION

function showQuizQuestion() {
    hasAnswered = false;

    let currentQuestion = quizQuestions[quizIndex];

    document.getElementById("quizProgress").innerText =
        `Question ${quizIndex + 1} of ${quizQuestions.length}`;

    document.getElementById("quizQuestion").innerText =
        currentQuestion.question;

    document.getElementById("quizFeedback").innerText = "";

    let optionsContainer = document.getElementById("optionsContainer");

    optionsContainer.innerHTML = "";

    document.getElementById("nextQuizButton").disabled = true;

    currentQuestion.options.forEach((option, index) => {

        let button = document.createElement("button");

        button.innerText = option;
        button.className = "option-btn";

        button.onclick = function() {
            checkAnswer(index);
        };

        optionsContainer.appendChild(button);
    });

    document.getElementById("nextQuizButton").innerText =
        quizIndex === quizQuestions.length - 1
        ? "Show Result"
        : "Next Question";
}


// CHECK ANSWER

function checkAnswer(selectedIndex) {
    if (hasAnswered) return;

    hasAnswered = true;

    let correctIndex = quizQuestions[quizIndex].answer;

    let buttons = document.querySelectorAll(".option-btn");

    buttons[correctIndex].classList.add("correct");

    if (selectedIndex === correctIndex) {
        score++;

        document.getElementById("quizFeedback").innerText =
            "Correct Answer! Well Done!";
    } else {
        buttons[selectedIndex].classList.add("wrong");

        document.getElementById("quizFeedback").innerText =
            "Wrong Answer! Correct answer is highlighted in green.";
    }

    buttons.forEach(button => {
        button.disabled = true;
    });

    document.getElementById("nextQuizButton").disabled = false;
}


// NEXT QUESTION

function nextQuizQuestion() {
    if (!hasAnswered) return;

    quizIndex++;

    if (quizIndex < quizQuestions.length) {
        showQuizQuestion();
    } else {
        showQuizResult();
    }
}


// FINAL RESULT

function showQuizResult() {
    document.getElementById("quizProgress").classList.add("hidden");
    document.getElementById("quizQuestion").classList.add("hidden");
    document.getElementById("optionsContainer").classList.add("hidden");
    document.getElementById("quizFeedback").innerText = "";
    document.getElementById("nextQuizButton").classList.add("hidden");

    let result = document.getElementById("quizResult");

    result.classList.remove("hidden");

    let percentage = (score / quizQuestions.length) * 100;

    result.innerHTML = `
        <h2>Quiz Completed!</h2>
        <h3>Your Score: ${score} / ${quizQuestions.length}</h3>
        <h3>Percentage: ${percentage}%</h3>
        <button onclick="startQuiz()">Restart Quiz</button>
    `;
}


// BACK TO FLASHCARDS

function backToFlashcards() {
    document.getElementById("quizSection").classList.add("hidden");
    document.getElementById("flashcardSection").classList.remove("hidden");
}


// INITIAL DISPLAY

displayCard();