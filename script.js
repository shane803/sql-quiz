const questions = [
    {
        q: "Which operator should be used to find records where the 'email' column contains no data?",
        opts: ["= NULL", "IS NULL", "LIKE NULL", "WHERE NULL"],
        ans: 1
    },
    {
        q: "In PostgreSQL, which operator performs a case-insensitive search?",
        opts: ["LIKE", "SEARCH", "ILIKE", "MATCH"],
        ans: 2
    },
    {
        q: "Which clause is used to sort the result set?",
        opts: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE BY"],
        ans: 1
    },
    {
        q: "What does the '%' wildcard match in a LIKE pattern?",
        opts: ["Exactly one character", "Zero or more characters", "Only numbers", "Only letters"],
        ans: 1
    }
];

let curIdx = 0;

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
    
    // Disable all buttons after selection
    document.querySelectorAll(".opt").forEach(b => b.disabled = true);

    if (idx === q.ans) {
        feedback.className = "feedback correct";
        feedback.innerText = "Correct!";
    } else {
        feedback.className = "feedback incorrect";
        feedback.innerText = `Incorrect. Correct answer: ${q.opts[q.ans]}`;
    }

    if (curIdx < questions.length - 1) {
        document.getElementById("next-btn").style.display = "inline-block";
    }
}

function nextQuestion() {
    curIdx++;
    loadQuestion();
}

loadQuestion();