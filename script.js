// Quiz Data
const quizData = [
    {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        correct: 0
    },
    {
        question: "Who wrote the Ramayana?",
        options: ["Valmiki", "Tulsidas", "Vyasa", "Kalidasa"],
        correct: 0
    },
    {
        question: "What is 5 + 3?",
        options: ["5", "8", "10", "15"],
        correct: 1
    }
];

// Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// DOM Elements
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const submitButton = document.getElementById("submit-btn");

// Load Question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = "";

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option");
        button.onclick = () => selectAnswer(button, index);
        optionsContainer.appendChild(button);
    });

    selectedOption = null;
}

// Select Answer
function selectAnswer(button, index) {
    const currentQuestion = quizData[currentQuestionIndex];
    const options = document.querySelectorAll(".option");

    // Reset all button styles
    options.forEach((option) => {
        option.style.backgroundColor = ""; // Reset color
        option.disabled = true; // Disable all buttons after selection
    });

    // Check the selected answer
    if (index === currentQuestion.correct) {
        button.style.backgroundColor = "green"; // Correct Answer
        score++;
    } else {
        button.style.backgroundColor = "red"; // Incorrect Answer
    }

    selectedOption = index; // Update selected option
}

// Navigation
nextButton.onclick = () => {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
};

prevButton.onclick = () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
};

// Submit Quiz
submitButton.onclick = () => {
    // Navigate to the results page with the score
    const resultPage = `results.html?score=${score}&total=${quizData.length}`;
    window.location.href = resultPage; // Redirect to results page
};

// Initialize
loadQuestion();


