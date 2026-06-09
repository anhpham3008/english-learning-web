const questions = [
  {
    question: "Father nghĩa là gì?",
    answers: ["Mẹ", "Bố", "Anh trai", "Bạn bè"],
    correct: "Bố"
  },
  {
    question: "Teacher nghĩa là gì?",
    answers: ["Học sinh", "Bác sĩ", "Giáo viên", "Tài xế"],
    correct: "Giáo viên"
  },
  {
    question: "Câu nào đúng ở thì hiện tại đơn?",
    answers: [
      "She like music.",
      "She likes music.",
      "She liking music.",
      "She liked music."
    ],
    correct: "She likes music."
  },
  {
    question: "Airport nghĩa là gì?",
    answers: ["Khách sạn", "Bản đồ", "Sân bay", "Vé"],
    correct: "Sân bay"
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");

function showQuestion() {
  answered = false;

  const item = questions[currentQuestion];

  questionElement.textContent = item.question;
  answersElement.innerHTML = "";

  item.answers.forEach(function(answer) {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", function() {
      checkAnswer(button, answer);
    });

    answersElement.appendChild(button);
  });

  scoreElement.textContent = `Điểm: ${score}/${questions.length}`;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "Xem kết quả";
  } else {
    nextButton.textContent = "Câu tiếp theo";
  }
}

function checkAnswer(button, answer) {
  if (answered === true) {
    return;
  }

  answered = true;

  const correctAnswer = questions[currentQuestion].correct;

  if (answer === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");

    const allButtons = document.querySelectorAll(".answer-btn");

    allButtons.forEach(function(btn) {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }

  scoreElement.textContent = `Điểm: ${score}/${questions.length}`;
}

nextButton.addEventListener("click", function() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    questionElement.textContent = "Bạn đã hoàn thành bài quiz!";
    answersElement.innerHTML = "";
    nextButton.style.display = "none";
    scoreElement.textContent = `Kết quả cuối cùng: ${score}/${questions.length}`;
  }
});

showQuestion();