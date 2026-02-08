const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const answerContainer = document.getElementById("answer-container");
const progressBar = document.getElementById("progress");
const resultScreen = document.getElementById("result-screen");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButtton = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");

const quizQuestionsArray = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
        ],
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false },
        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
        ],
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            { text: "Java", correct: false },
            { text: "Python", correct: false },
            { text: "Banana", correct: true },
            { text: "JavaScript", correct: false },
        ],
    },
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Au", correct: true },
            { text: "Ag", correct: false },
        ],
    },
];

let currectQuesitonIndex = 0;
let score = 0;
let answerDisabled = false;


totalQuestionSpan.textContent = quizQuestionsArray.length;
maxScoreSpan.textContent = quizQuestionsArray.length;


// Event Listener

startButton.addEventListener("click", startQuiz);
restartButtton.addEventListener("click",restartQuiz);

function startQuiz() {
    console.log("Quiz Started !");
    currectQuesitonIndex = 0;
    score = 0;
    scoreSpan.textContent = score;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();

}

function showQuestion() {

    answerDisabled = false;
    const currentQuestion = quizQuestionsArray[currectQuesitonIndex];
    currentQuestionSpan.textContent = currectQuesitonIndex + 1;
    const progressPercent = (currectQuesitonIndex / quizQuestionsArray.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;
    // todo: explain this in a second
    answerContainer.innerHTML = "";
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct
        button.addEventListener("click", selectAnswer);
        answerContainer.appendChild(button);
    })
}

function selectAnswer(event) {

    if (answerDisabled) return;
    answerDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    // todo: explain this in a sec
    Array.from(answerContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
        console.log(score);   
    }else{
        console.log("Is not Correct!");
        
    }

    setTimeout(() => {
        currectQuesitonIndex++;
        if (currectQuesitonIndex < quizQuestionsArray.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 2000)
}

function showResult() {
    resultScreen.classList.add("active");
    quizScreen.classList.remove("active");
    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestionsArray.length) * 100;
    if (percentage === 100) {
        resultMessage.innerText = "Perfect ! You're a Genuis!"
    } else if (percentage >= 80) {
        resultMessage.innerText = "Great Job! You know your Stuff!"
    } else if (percentage >= 60) {
        resultMessage.innerText = "Good Effor! Keep Learning!"
    } else if (percentage >= 40) {
        resultMessage.innerText = "Not Bad! Try Again to Improve!"
    } else {
        resultMessage.innerText = "Keep Study! You'll get Better!"
    }
}

function restartQuiz() {

    console.log("Restart Quiz");
    resultScreen.classList.remove("active");

    startQuiz();

}