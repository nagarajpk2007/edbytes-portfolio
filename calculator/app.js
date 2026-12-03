"use strict";

const firstInput = document.getElementById("a");
const secondInput = document.getElementById("b");
const resultElement = document.getElementById("result");
const operations = document.getElementById("operations");
const clearButton = document.getElementById("clear");

// Each operation has its own explicit function, as requested in the task.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero. Enter a non-zero second number.");
  }
  return a / b;
}

function showMessage(message, kind = "") {
  resultElement.textContent = message;
  resultElement.className = `result ${kind}`.trim();
}

function calculate(operation) {
  const rawA = firstInput.value.trim();
  const rawB = secondInput.value.trim();

  if (rawA === "" || rawB === "") {
    showMessage("Enter both numbers before choosing an operation.", "error");
    return;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage("Both inputs must be valid finite numbers.", "error");
    return;
  }

  try {
    let answer;
    switch (operation) {
      case "+": answer = add(a, b); break;
      case "-": answer = subtract(a, b); break;
      case "*": answer = multiply(a, b); break;
      case "/": answer = divide(a, b); break;
      default:
        showMessage("Please choose one of the four operations.", "error");
        return;
    }

    if (!Number.isFinite(answer)) {
      showMessage("The result is outside the supported numeric range.", "error");
      return;
    }

    showMessage(`Result: ${answer}`, "success");
  } catch (error) {
    showMessage(error.message, "error");
  }
}

operations.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-op]");
  if (!button) return;
  calculate(button.dataset.op);
});

clearButton.addEventListener("click", () => {
  firstInput.value = "";
  secondInput.value = "";
  showMessage("Choose an operation to see the result.");
  firstInput.focus();
});
