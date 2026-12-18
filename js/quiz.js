
// ============================================
// VOCES SIN FRONTERAS
// 03 - DESAFÍO DE CONOCIMIENTOS
// ============================================

const questions = [
    {
        question: "¿Qué significa la igualdad de género?",
        answers: [
            "Que todas las personas tengan los mismos derechos y oportunidades.",
            "Que solo las mujeres tengan derechos.",
            "Que los hombres tengan más oportunidades."
        ],
        correct: 0,
        explanation: "La igualdad de género busca que todas las personas tengan los mismos derechos y oportunidades."
    },
    {
        question: "¿En qué año se aprobó la Declaración Universal de los Derechos Humanos?",
        answers: [
            "1945",
            "1948",
            "1960"
        ],
        correct: 1,
        explanation: "Fue aprobada por las Naciones Unidas en 1948 y reconoce derechos fundamentales para todas las personas."
    },
    {
        question: "¿Cuál es un ejemplo de violencia contra las mujeres?",
        answers: [
            "Respetar sus decisiones.",
            "Apoyar sus estudios.",
            "Controlar, amenazar o agredir a una mujer."
        ],
        correct: 2,
        explanation: "La violencia puede ser física, psicológica, sexual, económica y de otras formas."
    },
    {
        question: "¿Qué derecho permite a las mujeres acceder a la educación?",
        answers: [
            "El derecho a la educación.",
            "El derecho a guardar silencio.",
            "El derecho a no participar."
        ],
        correct: 0,
        explanation: "La educación es un derecho humano que debe garantizarse sin discriminación."
    },
    {
        question: "¿Cómo podemos promover la igualdad en nuestra comunidad?",
        answers: [
            "Reforzando los estereotipos.",
            "Respetando, escuchando y dando las mismas oportunidades.",
            "Impidiendo que las mujeres participen."
        ],
        correct: 1,
        explanation: "El respeto, la participación y las oportunidades equitativas ayudan a construir una sociedad más justa."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionCounter = document.getElementById("question-counter");
const quizScore = document.getElementById("quiz-score");
const progressBar = document.getElementById("quiz-progress-bar");
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const quizContent = document.getElementById("quiz-content");
const quizResult = document.getElementById("quiz-result");
const resultMessage = document.getElementById("result-message");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");

function showQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionCounter.textContent =
        `Pregunta ${currentQuestion + 1} de ${questions.length}`;

    quizScore.textContent = `Puntos: ${score}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionText.textContent = question.question;

    answerButtons.innerHTML = "";
    feedback.textContent = "";
    nextButton.hidden = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-button");
        button.type = "button";

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answerButtons.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answerButtons.querySelectorAll(".answer-button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.correct) {
        score++;
        feedback.textContent = "¡Correcto! " + question.explanation;
        feedback.style.color = "#32966b";
    } else {
        buttons[selectedIndex].classList.add("incorrect");
        feedback.textContent = "Respuesta incorrecta. " + question.explanation;
        feedback.style.color = "#b94b4b";
    }

    quizScore.textContent = `Puntos: ${score}`;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Ver resultado"
            : "Siguiente pregunta";

    nextButton.hidden = false;
}

function showResult() {
    quizContent.hidden = true;
    quizResult.hidden = false;

    finalScore.textContent =
        `Obtuviste ${score} de ${questions.length} puntos.`;

    if (score === questions.length) {
        resultMessage.textContent =
            "¡Excelente! Dominas muy bien estos conocimientos.";
    } else if (score >= 3) {
        resultMessage.textContent =
            "¡Buen trabajo! Sigue aprendiendo y fortaleciendo tus conocimientos.";
    } else {
        resultMessage.textContent =
            "¡No te desanimes! Cada respuesta es una oportunidad para aprender.";
    }

    progressBar.style.width = "100%";
}

nextButton.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    quizResult.hidden = true;
    quizContent.hidden = false;

    showQuestion();
});

showQuestion();
