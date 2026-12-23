interface Question {
    text: string;
    options: string[];
    answer: number;
}
const questions: Question[] = [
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
const $ = (id: string) =>
    document.getElementById(id) as HTMLElement;

const questionEl = $("question");
const optionsEl = $("options");
const highScoreEl = $("highScore");
const messageEl = $("message");
const nextBtn = $("nextBtn") as HTMLButtonElement;
const restartBtn = $("restartBtn") as HTMLButtonElement;
const scoreEl = $("score");

// Quiz variables
let current = 0;
let score = 0;
let answered = false;

// LocalStorage key
const KEY = "quizHighScore";

// Display high score
function getHighScore(): number {
    const saved = localStorage.getItem(KEY);
    return saved ? Number(saved) : 0;
}

// Save new high score
function saveHighScore(score: number): void {
    if (score > getHighScore()) {
        localStorage.setItem(KEY, String(score));
    }
}

// Update high score on screen
function updateHighScore(): void {
    highScoreEl.textContent =
        `High Score: ${getHighScore()}`;
}

// Display current question
function showQuestion(): void {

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
function checkAnswer(
    chosen: number,
    selectedBtn: HTMLButtonElement
): void {

    if (answered) return;

    answered = true;

    const q = questions[current];

    const buttons =
        optionsEl.querySelectorAll("button");

    buttons.forEach(btn => {
        (btn as HTMLButtonElement).disabled = true;
    });

    if (chosen === q.answer) {

        score++;

        messageEl.textContent = "Correct Answer!";

        selectedBtn.style.background = "#bbf7d0";

    } else {

        messageEl.textContent = "Wrong Answer!";

        selectedBtn.style.background = "#fecaca";

        const correctBtn =
            buttons[q.answer] as HTMLButtonElement;

        correctBtn.style.background = "#bbf7d0";
    }

    nextBtn.disabled = false;
}

// Move to next question
function nextQuestion(): void {

    if (!answered) return;

    current++;

    if (current < questions.length) {

        showQuestion();

    } else {

        finishQuiz();
    }
}

// Finish quiz
function finishQuiz(): void {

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
function restartQuiz(): void {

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
