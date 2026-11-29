// =====================================
// QUIZMASTER - QUESTION BANK
// 40 QUESTIONS
// =====================================

const questions = [

    // ========== C++ EASY ==========
    {
        category: "cpp", difficulty: "easy",
        question: "Which symbol is used to end a statement in C++?",
        answers: [":", ";", ".", ","],
        correct: 1
    },
    {
        category: "cpp", difficulty: "easy",
        question: "Which keyword is used to declare an integer?",
        answers: ["float", "char", "int", "string"],
        correct: 2
    },
    {
        category: "cpp", difficulty: "easy",
        question: "Which function is the starting point of a C++ program?",
        answers: ["start()", "main()", "run()", "begin()"],
        correct: 1
    },
    {
        category: "cpp", difficulty: "easy",
        question: "Which operator is used for output in C++?",
        answers: [">>", "<<", "==", "&&"],
        correct: 1
    },

    // ========== C++ MEDIUM ==========
    {
        category: "cpp", difficulty: "medium",
        question: "Which loop executes its body at least once?",
        answers: ["for", "while", "do-while", "None"],
        correct: 2
    },
    {
        category: "cpp", difficulty: "medium",
        question: "What is the index of the first element in an array?",
        answers: ["1", "-1", "0", "2"],
        correct: 2
    },
    {
        category: "cpp", difficulty: "medium",
        question: "Which operator is used to find the remainder?",
        answers: ["/", "%", "*", "//"],
        correct: 1
    },

    // ========== C++ HARD ==========
    {
        category: "cpp", difficulty: "hard",
        question: "What is the output of: cout << (5 / 2);",
        answers: ["2.5", "2", "3", "Error"],
        correct: 1
    },
    {
        category: "cpp", difficulty: "hard",
        question: "Which concept allows the same function name with different parameters?",
        answers: ["Inheritance", "Overloading", "Encapsulation", "Abstraction"],
        correct: 1
    },
    {
        category: "cpp", difficulty: "hard",
        question: "Which operator is used to access a member through a pointer?",
        answers: [".", "::", "->", "&"],
        correct: 2
    },

    // ========== HTML EASY ==========
    {
        category: "html", difficulty: "easy",
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        category: "html", difficulty: "easy",
        question: "Which tag is used for the largest heading?",
        answers: ["<h6>", "<head>", "<h1>", "<heading>"],
        correct: 2
    },
    {
        category: "html", difficulty: "easy",
        question: "Which tag is used to insert an image?",
        answers: ["<image>", "<img>", "<picture>", "<src>"],
        correct: 1
    },
    {
        category: "html", difficulty: "easy",
        question: "Which tag creates a hyperlink?",
        answers: ["<link>", "<href>", "<a>", "<url>"],
        correct: 2
    },

    // ========== HTML MEDIUM ==========
    {
        category: "html", difficulty: "medium",
        question: "Which attribute provides alternative text for an image?",
        answers: ["src", "alt", "title", "href"],
        correct: 1
    },
    {
        category: "html", difficulty: "medium",
        question: "Which HTML tag creates an unordered list?",
        answers: ["<ol>", "<li>", "<ul>", "<list>"],
        correct: 2
    },
    {
        category: "html", difficulty: "medium",
        question: "Which input type hides the entered characters?",
        answers: ["text", "hidden", "password", "secure"],
        correct: 2
    },

    // ========== HTML HARD ==========
    {
        category: "html", difficulty: "hard",
        question: "Which attribute makes a form field mandatory?",
        answers: ["validate", "required", "mandatory", "must"],
        correct: 1
    },
    {
        category: "html", difficulty: "hard",
        question: "Which tag is used to define a section of navigation links?",
        answers: ["<navigate>", "<nav>", "<navigation>", "<links>"],
        correct: 1
    },
    {
        category: "html", difficulty: "hard",
        question: "Which HTML element is used to embed another webpage?",
        answers: ["<frame>", "<web>", "<iframe>", "<embedpage>"],
        correct: 2
    },

    // ========== CSS EASY ==========
    {
        category: "css", difficulty: "easy",
        question: "What does CSS stand for?",
        answers: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        category: "css", difficulty: "easy",
        question: "Which property changes text color?",
        answers: ["font-color", "text-color", "color", "background"],
        correct: 2
    },
    {
        category: "css", difficulty: "easy",
        question: "Which symbol selects an element by ID?",
        answers: [".", "#", "*", "&"],
        correct: 1
    },
    {
        category: "css", difficulty: "easy",
        question: "Which property changes the background color?",
        answers: ["color", "background-color", "bgcolor", "background-style"],
        correct: 1
    },

    // ========== CSS MEDIUM ==========
    {
        category: "css", difficulty: "medium",
        question: "Which property controls the space outside an element?",
        answers: ["padding", "margin", "border", "spacing"],
        correct: 1
    },
    {
        category: "css", difficulty: "medium",
        question: "Which display value creates a flexible layout?",
        answers: ["block", "inline", "flex", "static"],
        correct: 2
    },
    {
        category: "css", difficulty: "medium",
        question: "Which property controls the thickness of text?",
        answers: ["font-style", "font-weight", "text-size", "font-family"],
        correct: 1
    },

    // ========== CSS HARD ==========
    {
        category: "css", difficulty: "hard",
        question: "Which CSS property controls the stacking order of elements?",
        answers: ["position", "display", "z-index", "overflow"],
        correct: 2
    },
    {
        category: "css", difficulty: "hard",
        question: "Which pseudo-class applies a style when the mouse is over an element?",
        answers: [":active", ":focus", ":hover", ":visited"],
        correct: 2
    },
    {
        category: "css", difficulty: "hard",
        question: "Which unit is relative to the root element's font size?",
        answers: ["px", "em", "rem", "%"],
        correct: 2
    },

    // ========== JAVASCRIPT EASY ==========
    {
        category: "javascript", difficulty: "easy",
        question: "Which keyword declares a block-scoped variable that can be reassigned?",
        answers: ["var", "let", "const", "static"],
        correct: 1
    },
    {
        category: "javascript", difficulty: "easy",
        question: "Which function displays a message in the browser console?",
        answers: ["print()", "display()", "console.log()", "show()"],
        correct: 2
    },
    {
        category: "javascript", difficulty: "easy",
        question: "Which symbol is used for single-line comments?",
        answers: ["<!--", "//", "**", "##"],
        correct: 1
    },
    {
        category: "javascript", difficulty: "easy",
        question: "Which keyword is used to define a function?",
        answers: ["func", "method", "function", "define"],
        correct: 2
    },

    // ========== JAVASCRIPT MEDIUM ==========
    {
        category: "javascript", difficulty: "medium",
        question: "Which method adds an element to the end of an array?",
        answers: ["pop()", "push()", "shift()", "join()"],
        correct: 1
    },
    {
        category: "javascript", difficulty: "medium",
        question: "Which operator checks both value and type equality?",
        answers: ["=", "==", "===", "!="],
        correct: 2
    },
    {
        category: "javascript", difficulty: "medium",
        question: "Which method selects an HTML element using its ID?",
        answers: [
            "document.query()",
            "document.getElementById()",
            "document.getClass()",
            "window.select()"
        ],
        correct: 1
    },

    // ========== JAVASCRIPT HARD ==========
    {
        category: "javascript", difficulty: "hard",
        question: "What does NaN stand for?",
        answers: [
            "Not a Number",
            "No assigned Number",
            "Negative and Null",
            "New Array Number"
        ],
        correct: 0
    },
    {
        category: "javascript", difficulty: "hard",
        question: "Which array method creates a new array by transforming each element?",
        answers: ["filter()", "forEach()", "map()", "find()"],
        correct: 2
    },
    {
        category: "javascript", difficulty: "hard",
        question: "What does JSON.parse() do?",
        answers: [
            "Converts an object to JSON text",
            "Converts JSON text into a JavaScript value",
            "Deletes JSON data",
            "Creates a new HTML element"
        ],
        correct: 1
    }
];


// =====================================
// QUIZ VARIABLES
// =====================================

const $ = id => document.getElementById(id);

let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let playerName = "";
let userAnswers = [];
let timeLeft = [];
let timerInterval = null;
let quizFinished = false;

const TIME_PER_QUESTION = 30;


// =====================================
// START QUIZ
// =====================================

$("start-btn").addEventListener("click", startQuiz);

function startQuiz() {
    playerName = $("player-name").value.trim();

    const selectedCategory = $("category").value;
    const selectedDifficulty = $("difficulty").value;

    $("start-error").textContent = "";

    if (playerName === "") {
        $("start-error").textContent = "Please enter your name first.";
        return;
    }

    quizQuestions = questions.filter(q => {
        const categoryMatch =
            selectedCategory === "all" ||
            q.category === selectedCategory;

        const difficultyMatch =
            q.difficulty === selectedDifficulty;

        return categoryMatch && difficultyMatch;
    });

    if (quizQuestions.length === 0) {
        $("start-error").textContent = "No questions available.";
        return;
    }

    currentQuestion = 0;
    score = 0;
    quizFinished = false;

    userAnswers = new Array(quizQuestions.length).fill(null);
    timeLeft = new Array(quizQuestions.length).fill(TIME_PER_QUESTION);

    $("player-display").textContent = playerName;

    $("start-screen").classList.add("hide");
    $("result-screen").classList.add("hide");
    $("quiz-screen").classList.remove("hide");

    showQuestion();
}


// =====================================
// DISPLAY QUESTION
// =====================================

function showQuestion() {
    if (quizFinished) return;

    clearInterval(timerInterval);

    const q = quizQuestions[currentQuestion];

    $("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    $("question").textContent = q.question;

    $("score").textContent = `Score: ${calculateScore()}`;

    $("progress-bar").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    $("feedback").textContent = "";

    $("previous-btn").disabled = currentQuestion === 0;

    if (currentQuestion === quizQuestions.length - 1) {
        $("next-btn").classList.add("hide");
        $("submit-btn").classList.remove("hide");
    } else {
        $("next-btn").classList.remove("hide");
        $("submit-btn").classList.remove("hide");
    }

    $("answer-buttons").innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;

        if (userAnswers[currentQuestion] !== null) {
            button.disabled = true;

            if (index === q.correct) {
                button.classList.add("correct");
            }

            if (index === userAnswers[currentQuestion] &&
                index !== q.correct) {
                button.classList.add("wrong");
            }
        } else {
            button.addEventListener("click", () => selectAnswer(index));
        }

        $("answer-buttons").appendChild(button);
    });

    if (userAnswers[currentQuestion] !== null) {
        showFeedback();
    }

    updateTimer();
    startTimer();
}


// =====================================
// ANSWER SELECTION
// =====================================

function selectAnswer(index) {
    if (quizFinished || userAnswers[currentQuestion] !== null) return;

    userAnswers[currentQuestion] = index;

    const q = quizQuestions[currentQuestion];
    const buttons = $("answer-buttons").children;

    Array.from(buttons).forEach((button, i) => {
        button.disabled = true;

        if (i === q.correct) {
            button.classList.add("correct");
        }

        if (i === index && index !== q.correct) {
            button.classList.add("wrong");
        }
    });

    showFeedback();

    $("score").textContent = `Score: ${calculateScore()}`;
}

function showFeedback() {
    const q = quizQuestions[currentQuestion];
    const selected = userAnswers[currentQuestion];

    if (selected === q.correct) {
        $("feedback").textContent = "✓ Correct answer! Well done.";
        $("feedback").style.color = "#4ade80";
    } else {
        $("feedback").textContent =
            `✕ Incorrect. Correct answer: ${q.answers[q.correct]}`;
        $("feedback").style.color = "#fb7185";
    }
}


// =====================================
// TIMER
// =====================================

function updateTimer() {
    $("timer").textContent = timeLeft[currentQuestion];

    if (timeLeft[currentQuestion] <= 10) {
        $("timer").style.color = "#fb7185";
    } else {
        $("timer").style.color = "#ffffff";
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (quizFinished) {
            clearInterval(timerInterval);
            return;
        }

        if (userAnswers[currentQuestion] !== null) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft[currentQuestion]--;

        updateTimer();

        if (timeLeft[currentQuestion] <= 0) {
            clearInterval(timerInterval);

            $("feedback").textContent = "Time's up! Moving to the next question.";
            $("feedback").style.color = "#fbbf24";

            setTimeout(() => {
                if (quizFinished) return;

                if (currentQuestion < quizQuestions.length - 1) {
                    currentQuestion++;
                    showQuestion();
                } else {
                    finishQuiz();
                }
            }, 1000);
        }
    }, 1000);
}


// =====================================
// NAVIGATION
// =====================================

$("next-btn").addEventListener("click", () => {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
});

$("previous-btn").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

$("submit-btn").addEventListener("click", finishQuiz);


// =====================================
// SCORE CALCULATION
// =====================================

function calculateScore() {
    let total = 0;

    quizQuestions.forEach((q, index) => {
        if (userAnswers[index] === q.correct) {
            total++;
        }
    });

    return total;
}


// =====================================
// FINISH QUIZ
// =====================================

function finishQuiz() {
    if (quizFinished) return;

    quizFinished = true;
    clearInterval(timerInterval);

    score = calculateScore();

    const total = quizQuestions.length;
    const wrong = userAnswers.filter((answer, index) =>
        answer !== null && answer !== quizQuestions[index].correct
    ).length;

    const unanswered = userAnswers.filter(answer =>
        answer === null
    ).length;

    const percentage = Math.round((score / total) * 100);

    $("quiz-screen").classList.add("hide");
    $("result-screen").classList.remove("hide");

    $("welcome-result").textContent =
        `Well done, ${playerName}! Here is your performance summary.`;

    $("final-score").textContent = `${score} / ${total}`;
    $("correct-count").textContent = score;
    $("wrong-count").textContent = wrong;
    $("unanswered-count").textContent = unanswered;

    if (percentage >= 80) {
        $("result-message").textContent =
            `Outstanding! You scored ${percentage}%.`;
    } else if (percentage >= 50) {
        $("result-message").textContent =
            `Good job! You scored ${percentage}%. Keep improving!`;
    } else {
        $("result-message").textContent =
            `You scored ${percentage}%. Practice and try again!`;
    }

    showReview();
    saveLeaderboard(percentage);
}


// =====================================
// ANSWER REVIEW
// =====================================

function showReview() {
    $("answer-review").innerHTML = "";

    quizQuestions.forEach((q, index) => {
        const selected = userAnswers[index];

        const review = document.createElement("p");

        let answerText;

        if (selected === null) {
            answerText = "Not answered";
        } else {
            answerText = q.answers[selected];
        }

        review.textContent =
            `${index + 1}. ${q.question} | Your answer: ${answerText} | Correct answer: ${q.answers[q.correct]}`;

        $("answer-review").appendChild(review);
    });
}


// =====================================
// LEADERBOARD
// =====================================

function saveLeaderboard(percentage) {
    let leaderboard = JSON.parse(
        localStorage.getItem("quizLeaderboard") || "[]"
    );

    leaderboard.push({
        name: playerName,
        score: score,
        total: quizQuestions.length,
        percentage: percentage
    });

    leaderboard.sort((a, b) => b.percentage - a.percentage);

    leaderboard = leaderboard.slice(0, 5);

    localStorage.setItem(
        "quizLeaderboard",
        JSON.stringify(leaderboard)
    );

    displayLeaderboard();
}

function displayLeaderboard() {
    const leaderboard = JSON.parse(
        localStorage.getItem("quizLeaderboard") || "[]"
    );

    $("leaderboard").innerHTML = "";

    if (leaderboard.length === 0) {
        $("leaderboard").textContent = "No scores yet.";
        return;
    }

    leaderboard.forEach((player, index) => {
        const row = document.createElement("p");

        row.textContent =
            `${index + 1}. ${player.name} — ${player.percentage}% (${player.score}/${player.total})`;

        $("leaderboard").appendChild(row);
    });
}


// =====================================
// RESTART QUIZ
// =====================================

$("restart-btn").addEventListener("click", () => {
    clearInterval(timerInterval);

    quizFinished = false;

    $("result-screen").classList.add("hide");
    $("quiz-screen").classList.add("hide");
    $("start-screen").classList.remove("hide");

    $("start-error").textContent = "";
    $("player-name").value = "";
});