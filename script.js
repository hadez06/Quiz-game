const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answer-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [

    {
    question: "Which planet is known as the Red Planet?",
    answers: [
        { text: " A. Earth", correct: false },
        { text: " B. Mars", correct: true },
        { text: " C. Jupiter", correct: false },
        { text: " D. Venus", correct: false },
    ],
},

{
    question: "Which is the largest continent?",
    answers: [
        { text: " A. Africa", correct: false },
        { text: " B. Europe", correct: false },
        { text: " C. Asia", correct: true },
        { text: " D. South America", correct: false },
    ],
},

{
    question: "Which country is famous for pyramids?",
    answers: [
        { text: " A. Kenya", correct: false },
        { text: " B. Mexico", correct: false },
        { text: " C. Egypt", correct: true },
        { text: " D. India", correct: false },
    ],
},

{
    question: "What is the fastest land animal?",
    answers: [
        { text: " A. Lion", correct: false },
        { text: " B. Cheetah", correct: true },
        { text: " C. Horse", correct: false },
        { text: " D. Leopard", correct: false },
    ],
},

{
    question: "Which organ pumps blood in the human body?",
    answers: [
        { text: " A. Brain", correct: false },
        { text: " B. Lungs", correct: false },
        { text: " C. Heart", correct: true },
        { text: " D. Liver", correct: false },
    ],
},

{
    question: "Who invented the telephone?",
    answers: [
        { text: " A. Thomas Edison", correct: false },
        { text: " B. Alexander Graham Bell", correct: true },
        { text: " C. Isaac Newton", correct: false },
        { text: " D. Albert Einstein", correct: false },
    ],
},

{
    question: "Which country has the largest population in the world?",
    answers: [
        { text: " A. USA", correct: false },
        { text: " B. India", correct: true },
        { text: " C. China", correct: false },
        { text: " D. Brazil", correct: false },
    ],
},

{
    question: "What does CPU stand for?",
    answers: [
        { text: " A. Central Processing Unit", correct: true },
        { text: " B. Computer Personal Unit", correct: false },
        { text: " C. Central Program Utility", correct: false },
        { text: " D. Control Processing Unit", correct: false },
    ],
},

{
    question: "Which country uses the yen as its currency?",
    answers: [
        { text: " A. South Korea", correct: false },
        { text: " B. China", correct: false },
        { text: " C. Japan", correct: true },
        { text: " D. Thailand", correct: false },
    ],
},

{
    question: "Which ocean is the largest?",
    answers: [
        { text: " A. Indian Ocean", correct: false },
        { text: " B. Atlantic Ocean", correct: false },
        { text: " C. Pacific Ocean", correct: true },
        { text: " D. Arctic Ocean", correct: false },
    ],
},

{
    question: "Which country is known as the Land of the Rising Sun?",
    answers: [
        { text: " A. China", correct: false },
        { text: " B. Japan", correct: true },
        { text: " C. Thailand", correct: false },
        { text: " D. Korea", correct: false },
    ],
},

{
    question: "Which country hosted the 2010 World Cup?",
    answers: [
        { text: " A. Brazil", correct: false },
        { text: " B. Germany", correct: false },
        { text: " C. South Africa", correct: true },
        { text: " D. Russia", correct: false },
    ],
},

{
    question: "Which African country is known as the 'Pearl of Africa'?",
    answers: [
        { text: " A. Kenya", correct: false },
        { text: " B. Tanzania", correct: false },
        { text: " C. Uganda", correct: true },
        { text: " D. Rwanda", correct: false },
    ],
},

{
    question: "Which is the most widely spoken native language in the world?",
    answers: [
        { text: " A. English", correct: false },
        { text: " B. Spanish", correct: false },
        { text: " C. Mandarin Chinese", correct: true },
        { text: " D. French", correct: false },
    ],
},

{
    question: "What is the capital city of Canada?",
    answers: [
        { text: " A. Toronto", correct: false },
        { text: " B. Vancouver", correct: false },
        { text: " C. Ottawa", correct: true },
        { text: " D. Montreal", correct: false },
    ],
},


{
    question: "Who is known as the all-time top scorer in football history?",
    answers: [
        { text: " A. Lionel Messi", correct: false },
        { text: " B. Cristiano Ronaldo", correct: true },
        { text: " C. Neymar Jr", correct: false },
        { text: " D. Kylian Mbappé", correct: false },
    ],
},

{
    question: "What is the largest desert in the world?",
    answers: [
        { text: " A. Sahara Desert", correct: false },
        { text: " B. Arabian Desert", correct: false },
        { text: " C. Gobi Desert", correct: false },
        { text: " D. Antarctic Desert", correct: true },
    ],
},

{
    question: "Which country has the largest economy in the world?",
    answers: [
        { text: " A. China", correct: false },
        { text: " B. United States", correct: true },
        { text: " C. Japan", correct: false },
        { text: " D. Germany", correct: false },
    ],
},

{
    question: "Which country is known as the 'Safari Capital of Africa'?",
    answers: [
        { text: " A. Kenya", correct: true },
        { text: " B. South Africa", correct: false },
        { text: " C. Namibia", correct: false },
        { text: " D. Botswana", correct: false },
    ],
},

{
    question: "What is the hardest natural substance?",
    answers: [
        { text: " A. Gold", correct: false },
        { text: " B. Iron", correct: false },
        { text: " C. Diamond", correct: true },
        { text: " D. Silver", correct: false },
    ],
},

{
    question: "Which sport is known as the 'king of sports'?",
    answers: [
        { text: " A. Basketball", correct: false },
        { text: " B. Cricket", correct: false },
        { text: " C. Football", correct: true },
        { text: " D. Tennis", correct: false },
    ],
},

{
    question: "Which is the smallest country in the world?",
    answers: [
        { text: " A. Monaco", correct: false },
        { text: " B. Vatican City", correct: true },
        { text: " C. Malta", correct: false },
        { text: " D. Luxembourg", correct: false },
    ],
},

{
    question: "What is the main source of energy for Earth?",
    answers: [
        { text: " A. Moon", correct: false },
        { text: " B. Sun", correct: true },
        { text: " C. Wind", correct: false },
        { text: " D. Water", correct: false },
    ],
},

{
    question: "Which African country has the largest population?",
    answers: [
        { text: " A. Kenya", correct: false },
        { text: " B. Ethiopia", correct: false },
        { text: " C. Nigeria", correct: true },
        { text: " D. South Africa", correct: false },
    ],
},

{
        question: "What is the capital of Germany?",
        answers: [
            { text: " A. London", correct: false},
            { text: " B. Berlin", correct: true },
            { text: " C. Honkong", correct: false },
            { text: " D. Paris", correct: false },
        ],
 },

{
        question: "When was Kenyan constitution changed",
        answers: [
            { text: " A. 1998", correct: false },
            { text: " B. 2007", correct: false },
            { text: " C. 2010", correct: true },
            { text: " D. 1968", correct: false },  
        ],
    },


{
        question: "How many countries is in Africa",
        answers: [
            { text: " A. 55", correct: true },
            { text: " B. 58", correct: false },
            { text: " C. 65", correct: false },
            { text: " D. 63", correct: false },
        ],
    },

{
    question: "Which is the smallest continent in the world?",
    answers: [
        { text: " A. Europe", correct: false },
        { text: " B. Australia", correct: true },
        { text: " C. Antarctica", correct: false },
        { text: " D. South America", correct: false },
    ],
},

{
        question: "Who was the second prime-minister of Kenya",
        answers: [
            { text: " A. Ronald Ngala", correct: false },
            { text: " B. Raila Odinga", correct: true },
            { text: " C. Tom mboya", correct: false },
            { text: " D. Gorge Saitoti", correct: false },
        ],
    },

 {
    question: "Which Football team is known as 'World Champions'?",
    answers: [
        { text: " A. Manchester City", correct: false },
        { text: " B. Chelsea", correct: true },
        { text: " C. Liverpool", correct: false },
        { text: " D. Arsenal", correct: false },
    ],
},

];

//Quiz state Vars
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz)

function startQuiz() {
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion()
}

function showQuestion() {
    //reset state
    answerDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progresspercent =(currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progresspercent+ "%"

    questionText.textContent = currentQuestion.question
    // todo: explain this in a second
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    //optimization check
    if(answerDisabled) return 

    answerDisabled = true;

    const selectButton = event.target;
    const isCorrect = selectButton.dataset.correct === "true";

    // todo: explain this in a sec
    Array.from(answersContainer.children).forEach((button) => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectButton) {
            button.classList.add("incorrect");
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score
    }

     setTimeout (()=> {
        currentQuestionIndex++;

        //check if there are more question or if the quiz is over
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else {
            showResults()
        }
    },1000)
}

function showResults() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100

    if (percentage === 100) {
        resultMessage.textContent = "perfect! You're a genius!";
    } else if (percentage >=80) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if (percentage >=60) {
        resultMessage.textContent = "Good effort! keep learning!";
    } else if (percentage >=40) {
        resultMessage.textContent = "Not bad! Try again to improve!";
    } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
    }
}
function restartQuiz() {
    resultScreen.classList.remove("active");

    startQuiz();
}
