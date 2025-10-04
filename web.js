const questionsBank = [
  { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
  { q: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], correct: 2 },
  { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], correct: 1 },
  { q: "What is 5 × 3?", options: ["15", "10", "20", "25"], correct: 0 },
  { q: "Which gas do plants absorb?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 }
];

let student = {};
let selectedQuestions = [];

function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const error = document.getElementById("regError");

  try {
    if (!name || !email || isNaN(age)) throw "All fields are required.";
    if (age < 12) throw "Age must be at least 12.";

    student = { name, email, age };
    error.textContent = "";
    document.getElementById("registration").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    loadQuiz();
  } catch (err) {
    error.textContent = err;
  }
}

function loadQuiz() {
  selectedQuestions = [];
  const used = new Set();
  while (selectedQuestions.length < 3)
   {
    const i = Math.floor(Math.random() * questionsBank.length);
    if (!used.has(i)) {
      used.add(i);
      selectedQuestions.push(questionsBank[i]);
    }
  }

  const container = document.getElementById("questions");
  container.innerHTML = "";
  selectedQuestions.forEach((q, idx) => {
    const html = `<p>${idx + 1}. ${q.q}</p>` +
      q.options.map((opt, i) =>
        `<label><input type="radio" name="q${idx}" value="${i}" required /> ${opt}</label>`
      ).join("<br>");
    container.innerHTML += html + "<br>";
  });

  document.getElementById("quizForm").onsubmit = processAnswers;
}

function processAnswers(e) {
  e.preventDefault();
  document.getElementById("loading").textContent = "Calculating result...";

  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      const answers = [];
      selectedQuestions.forEach((q, idx) => {
        const selected = document.querySelector(`input[name="q${idx}"]:checked`);
        const ans = parseInt(selected.value);
        answers.push(ans);
        if (ans === q.correct) score += 1;
      });

      const percentage = (score / selectedQuestions.length) * 100;
      let grade = "D";
      if (percentage >= 80) grade = "A";
      else if (percentage >= 60) grade = "B";
      else if (percentage >= 40) grade = "C";

      const timestamp = new Date().toLocaleString();
      const result = {... student, answers, score, percentage, grade, timestamp };

      resolve(result);
    }, Math.random() * 1000 + 2000); 
  }).then((result) => {
    document.getElementById("loading").textContent = "";
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("summary").innerHTML = `
          Name: ${result.name}<br>
          Email: ${result.email}<br>
          Age: ${result.age}<br>
          Score: ${result.score} / ${selectedQuestions.length}<br>
          Percentage: ${result.percentage.toFixed(2)}%<br>
          Grade: ${result.grade}<br>
          Timestamp: ${result.timestamp}
        `;

    document.getElementById("jsonOutput").textContent = JSON.stringify(result, null, 2);
  });
}