const question = document.getElementById("question");
const answer = document.getElementById("answer");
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
const quiz_time_h1 = document.getElementById("quiz-time-h1");
const quiz_line = document.getElementById("quiz-line");

const difficulty = "easy";
const category = "9";
const amount = "10";
const type = "multiple";
const URL = `https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=${type}`;

let currectQuesitonIndex = 0;
let score = 0;
let answerDisabled = false;
let quizQuestionArray = [];

startButton.addEventListener("click", startQuiz);
restartButtton.addEventListener("click", restartQuiz);

let apiCalling = async () => {
    console.log("API Calling Start...");
    let responce = await fetch(URL);
    console.log("Server Responce Code : " + responce.status);
    // Change Responce to Json formet
    return data = await responce.json();
}

function startQuiz() {

    startButton.disabled = "true";
    startButton.innerText = "Please Wait !"

    apiCalling().then(data => {

        console.log("Quiz Started !");
        quiz_line.style.display = "block";
        currectQuesitonIndex = 0;
        score = 0;

        scoreSpan.textContent = score;
        startScreen.classList.remove("active");
        resultScreen.classList.remove("active");
        quizScreen.classList.add("active");
        gettingQuestions(data);

    }).catch(err => {
        console.log(err);
        quiz_time_h1.innerHTML = "Some Error Occured !";
        startButton.disabled = "false";
        startButton.innerText = "Try Again"
        quiz_line.style.display = "none";
    });
}

function gettingQuestions(data) {

    quizQuestionArray.length = 0;
    for (let index = 0; index < data.results.length; index++) {
        let questionObject = {
            question: data.results[index].question,
            answers: [
                { text: data.results[index].correct_answer, correct: true }
            ]
        }
        data.results[index].incorrect_answers.forEach(incorrect_answers => {
            questionObject.answers.push({
                text: incorrect_answers, correct: false
            })
        })
        shuffleAnswers(questionObject);
        quizQuestionArray.push(questionObject);
    }
    console.log(quizQuestionArray);
    showQuestion();
}

function shuffleAnswers(questionObj) {
    const answers = questionObj.answers;

    for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[j]] = [answers[j], answers[i]];
    }
}

function showQuestion() {

    totalQuestionSpan.textContent = quizQuestionArray.length;
    maxScoreSpan.textContent = quizQuestionArray.length;

    answerDisabled = false;
    const currentQuestion = quizQuestionArray[currectQuesitonIndex];
    currentQuestionSpan.textContent = currectQuesitonIndex + 1;
    const progressPercent = (currectQuesitonIndex / quizQuestionArray.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.innerHTML = currentQuestion.question;
    answerContainer.innerHTML = "";
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text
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
    } else {
        console.log("Is not Correct!");

    }

    setTimeout(() => {
        currectQuesitonIndex++;
        if (currectQuesitonIndex < quizQuestionArray.length) {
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

    const percentage = (score / quizQuestionArray.length) * 100;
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
    restartButtton.innerHTML = "Please Wait !";

    startQuiz();

}