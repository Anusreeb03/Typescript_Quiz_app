"use strict";
const questions = [
    {
        text: "What does tsc do?",
        options: ["Compiles TS", "Styles", "Stores", "Deletes"],
        answer: 0
    },
    {
        text: "Which keyword is used to define a variable?",
        options: ["function", "let", "class", "return"],
        answer: 1
    },
    {
        text: "Which type represents text?",
        options: ["number", "boolean", "string", "void"],
        answer: 2
    },
    {
        text: "Which symbol is used for an array type?",
        options: ["{}", "[]", "()", "<>"],
        answer: 1
    },
    {
        text: "Which keyword defines an interface?",
        options: ["type", "object", "interface", "struct"],
        answer: 2
    }
];
// DOM elements
const $ = (id) => document.getElementById(id);
const questionEl = $("question");
const optionsEl = $("options");
const highScoreEl = $("highScore");
const messageEl = $("message");
const nextBtn = $("nextBtn");
const restartBtn = $("restartBtn");
const scoreEl = $("score");
// Quiz variables
let current = 0;
let score = 0;
let answered = false;
// LocalStorage key
const KEY = "quizHighScore";
// Display high score
function getHighScore() {
    const saved = localStorage.getItem(KEY);
    return saved ? Number(saved) : 0;
}
// Save new high score
function saveHighScore(score) {
    if (score > getHighScore()) {
        localStorage.setItem(KEY, String(score));
    }
}
// Update high score on screen
function updateHighScore() {
    highScoreEl.textContent =
        `High Score: ${getHighScore()}`;
}
// Display current question
function showQuestion() {
    const q = questions[current];
    questionEl.textContent = q.text;
    optionsEl.innerHTML = "";
    messageEl.textContent = "";
    answered = false;
    nextBtn.disabled = true;
    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(i, btn);
        optionsEl.appendChild(btn);
    });
}
// Check selected answer
function checkAnswer(chosen, selectedBtn) {
    if (answered)
        return;
    answered = true;
    const q = questions[current];
    const buttons = optionsEl.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.disabled = true;
    });
    if (chosen === q.answer) {
        score++;
        messageEl.textContent = "Correct Answer!";
        selectedBtn.style.background = "#bbf7d0";
    }
    else {
        messageEl.textContent = "Wrong Answer!";
        selectedBtn.style.background = "#fecaca";
        const correctBtn = buttons[q.answer];
        correctBtn.style.background = "#bbf7d0";
    }
    nextBtn.disabled = false;
}
// Move to next question
function nextQuestion() {
    if (!answered)
        return;
    current++;
    if (current < questions.length) {
        showQuestion();
    }
    else {
        finishQuiz();
    }
}
// Finish quiz
function finishQuiz() {
    saveHighScore(score);
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = "";
    messageEl.textContent = "Well done!";
    scoreEl.textContent =
        `Your Score: ${score} / ${questions.length}`;
    nextBtn.hidden = true;
    restartBtn.hidden = false;
    updateHighScore();
}
// Restart quiz
function restartQuiz() {
    current = 0;
    score = 0;
    answered = false;
    scoreEl.textContent = "";
    nextBtn.hidden = false;
    nextBtn.disabled = true;
    restartBtn.hidden = true;
    showQuestion();
}
// Button events
nextBtn.onclick = nextQuestion;
restartBtn.onclick = restartQuiz;
// Initial application
showQuestion();
updateHighScore();
