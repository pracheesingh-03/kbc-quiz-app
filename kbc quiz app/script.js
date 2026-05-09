const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
    correct: "Delhi"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correct: "Mars"
  },
  {
    question: "Who wrote the Mahabharata?",
    options: ["Valmiki", "Tulsidas", "Veda Vyasa", "Kalidas"],
    correct: "Veda Vyasa"
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Oxygen", "Gold", "Iron", "Zinc"],
    correct: "Oxygen"
  }
];

let currentIndex = 0;
let score = 0;

const questionBox = document.getElementById("question");
const optionsGrid = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const current = quizData[currentIndex];
  questionBox.textContent = current.question;
  optionsGrid.innerHTML = "";
  nextBtn.disabled = true;

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, current.correct);
    optionsGrid.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, correctAnswer) {
  const allOptions = document.querySelectorAll(".option-btn");

  allOptions.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (selectedBtn.textContent === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionBox.textContent = `🎉 You scored ${score} out of ${quizData.length}!`;
  optionsGrid.innerHTML = "";
  nextBtn.style.display = "none";
}

loadQuestion();
