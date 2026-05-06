const quizData = [
    {
        question: "What does UI stand for in UI/UX design?",
        options: ["User Identity", "User Interface", "Universal Integration", "User Interaction"],
        correct: 1
    },
    {
        question: "Which of these is a core principle of good UX design?",
        options: ["Adding many features", "Making things hard to find", "Empathy for the user", "Using complex jargon"],
        correct: 2
    },
    {
        question: "What does 'White Space' refer to in design?",
        options: ["White background", "Empty space around elements", "A design error", "Ad space"],
        correct: 1
    },
    {
        question: "Which tool is primarily used for UI prototyping?",
        options: ["Figma", "VS Code", "MongoDB", "Terminal"],
        correct: 0
    }
];


const quizScreen = document.getElementById('quiz-screen')
const currentNo = document.getElementById('current-question')
const totalNo = document.getElementById('total-question')
const questionText = document.getElementById('question-text')
const optionsContainer = document.getElementById('options-container')
const nextBtn = document.getElementById('next-btn')
const retryBtn = document.getElementById('retry-btn')
const totalScore = document.getElementById('total-score');
const resultScreen = document.getElementById('result-screen')
const scoreDisplay = document.getElementById('score');
let currentIndex = 0;
let hasAnswered = false

let score = 0;

function loadQuestion() {
    hasAnswered = false;
    optionsContainer.textContent = ""
    const currentQuestion = quizData[currentIndex]
    currentNo.textContent = currentIndex + 1;
    totalNo.textContent = quizData.length;
    optionsContainer.textContent = "";
    questionText.textContent = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button')
        button.classList.add('option-btn')
        button.textContent = `${index + 1} . ${option}`
        button.addEventListener('click', () => {
            selectOption(button, index);
        })
        optionsContainer.appendChild(button)
    })
    nextBtn.disabled = true;
    if (currentIndex < quizData.length) {
        nextBtn.textContent = "next"
    } else {
        nextBtn.textContent = "show result"
    }
}
function selectOption(button, index) {
    if (hasAnswered) return;
    hasAnswered = true;
    const currentQuestion = quizData[currentIndex]
    if (index == currentQuestion.correct) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('incorrect');
    }

    nextBtn.disabled = false;

}
nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
})


function showResult() {
    quizScreen.classList.remove('active')
    resultScreen.classList.add('active')
    scoreDisplay.textContent = score
    totalScore.textContent = quizData.length;
}

retryBtn.addEventListener('click', () => {
    initialize();
})
function initialize() {
    currentIndex = 0;
    hasAnswered = false;
    score = 0;
    resultScreen.classList.remove('active')
    quizScreen.classList.add('active')

    loadQuestion();
}
initialize();