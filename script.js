const questions = [
    {
        q: "Which operator should be used to find records where the 'email' column contains no data?",
        opts: ["= NULL", "IS NULL", "LIKE NULL", "WHERE NULL"],
        ans: 1
    },
    {
        q: "In a PostgreSQL database, which operator would you use to perform a case-insensitive search for a pattern?",
        opts: ["LIKE", "SEARCH", "ILIKE", "MATCH"],
        ans: 2
    },
    {
        q: "Which pattern string matches any value that ends with the letter 's'?",
        opts: ["'s%'", "'%s'", "'%s%'", "'_s'"],
        ans: 1
    },
    {
        q: "What is the primary purpose of the ORDER BY clause in an SQL statement?",
        opts: ["To filter rows", "To group data", "To sort the result set", "To join tables"],
        ans: 2
    },
    {
        q: "Which of the following is an example of an SQL string literal?",
        opts: ["Manager", "column_name", "'Manager'", "SELECT"],
        ans: 2
    },
    {
        q: "If you want to find records where a column 'price' is NOT between 10 and 20, which logical operator is used to reverse the condition?",
        opts: ["OR", "AND", "NOT", "REVERSE"],
        ans: 2
    },
    {
        q: "Which clause is used to specify the source table from which data is being retrieved?",
        opts: ["WHERE", "FROM", "SELECT", "TABLE"],
        ans: 1
    },
    {
        q: "When using multiple filters in a WHERE clause, which operator requires EVERY condition to be true for a row to be included?",
        opts: ["OR", "AND", "NOT", "ALL"],
        ans: 1
    },
    {
        q: "In the pattern '%_t%', what does the underscore (_) represent?",
        opts: ["Zero or more characters", "Exactly one character", "A whitespace character", "Any digit"],
        ans: 1
    },
    {
        q: "Which snippet correctly searches for a name containing 'cat' regardless of case in a standard SQL environment?",
        opts: [
            "name LIKE '%cat%'",
            "LOWER(name) LIKE '%cat%'",
            "name = ILIKE '%cat%'",
            "WHERE name '%cat%'"
        ],
        ans: 1
    }
];

let curIdx = 0;
let score = 0;

function loadQuestion() {
    const q = questions[curIdx];
    document.getElementById("question").innerText = `${curIdx + 1}. ${q.q}`;
    const optsContainer = document.getElementById("options");
    optsContainer.innerHTML = "";
    document.getElementById("feedback").style.display = "none";
    document.getElementById("next-btn").style.display = "none";

    q.opts.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "opt";
        btn.innerText = opt;
        btn.onclick = () => selectOption(idx);
        optsContainer.appendChild(btn);
    });
}

function selectOption(idx) {
    const q = questions[curIdx];
    const feedback = document.getElementById("feedback");
    feedback.style.display = "block";
    
    // Disable all option buttons once an answer is chosen
    document.querySelectorAll(".opt").forEach(b => b.disabled = true);

    if (idx === q.ans) {
        score++;
        feedback.className = "feedback correct";
        feedback.innerText = "Correct!";
    } else {
        feedback.className = "feedback incorrect";
        feedback.innerText = `Incorrect. Correct answer: ${q.opts[q.ans]}`;
    }

    const nextBtn = document.getElementById("next-btn");
    if (curIdx < questions.length - 1) {
        nextBtn.innerText = "Next Question";
        nextBtn.onclick = nextQuestion;
    } else {
        nextBtn.innerText = "See Results";
        nextBtn.onclick = showResults;
    }
    nextBtn.style.display = "inline-block";
}

function nextQuestion() {
    curIdx++;
    loadQuestion();
}

function showResults() {
    const container = document.getElementById("quiz-container");
    const percentage = Math.round((score / questions.length) * 100);
    
    container.innerHTML = `
        <h2>Quiz Complete! 🎉</h2>
        <p style="font-size: 20px; margin: 15px 0;">You scored <strong>${score} / ${questions.length}</strong> (${percentage}%).</p>
        <button id="next-btn" style="display:inline-block;" onclick="location.reload()">Restart Quiz</button>
    `;
}

// Initialize quiz on load
loadQuestion();
