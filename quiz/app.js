"use strict";

// The supplied question array is retained from the EdBytes starter pack.
const questions = [
  { text: "Which tag is a heading?", choices: ["h1", "p", "div"], answer: 0 },
  { text: "Which language styles a page?", choices: ["CSS", "SQL", "C++"], answer: 0 },
  { text: "How many days in a week?", choices: ["5", "7", "9"], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next");
const progressElement = document.getElementById("progress");
const progressCountElement = document.getElementById("progress-count");
const progressFill = document.getElementById("progress-fill");
const quizElement = document.getElementById("quiz");
const resultElement = document.getElementById("result");

function render() {
  const current = questions[index];
  questionElement.textContent = current.text;
  answersElement.replaceChildren();
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? "See final score" : "Next question";
  progressElement.textContent = `QUESTION ${index + 1} OF ${questions.length}`;
  progressCountElement.textContent = `${index} answered`;
  progressFill.style.width = `${(index / questions.length) * 100}%`;

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", () => chooseAnswer(choiceIndex));
    answersElement.append(button);
  });
}

function chooseAnswer(choiceIndex) {
  if (answered) return; // A question can only be counted once.
  answered = true;

  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;
  if (isCorrect) score += 1;

  [...answersElement.children].forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === current.answer) {
      button.classList.add("correct");
    } else if (buttonIndex === choiceIndex) {
      button.classList.add("incorrect");
    } else {
      button.classList.add("muted");
    }
  });

  feedbackElement.textContent = isCorrect
    ? "Correct! Well done."
    : `Not quite. The correct answer is ${current.choices[current.answer]}.`;
  feedbackElement.classList.add(isCorrect ? "good" : "bad");
  progressCountElement.textContent = `${index + 1} answered`;
  progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (!answered) return; // Prevent skipping or double-counting unanswered questions.
  if (index < questions.length - 1) {
    index += 1;
    render();
  } else {
    showResult();
  }
});

function showResult() {
  quizElement.hidden = true;
  resultElement.hidden = false;
  document.getElementById("final-score").textContent = `${score} / ${questions.length}`;
  document.getElementById("result-message").textContent =
    score === questions.length ? "Perfect score — all answers correct!" :
    score === 0 ? "Keep practising. You can try again!" :
    "Good effort. Review the answers and try again!";
  progressElement.textContent = "COMPLETED";
  progressCountElement.textContent = `${questions.length} answered`;
  progressFill.style.width = "100%";
}

document.getElementById("restart").addEventListener("click", () => {
  index = 0;
  score = 0;
  quizElement.hidden = false;
  resultElement.hidden = true;
  render();
});

render();
