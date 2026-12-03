"use strict";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const message = document.getElementById("message");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const STORAGE_KEY = "practice-tasks";

let tasks = [];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    tasks = Array.isArray(saved) ? saved.filter(item => typeof item === "string") : [];
  } catch {
    tasks = [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement("li");
    row.className = "task-item";

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete task: ${task}`);
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = "Task deleted.";
    });

    row.append(text, deleteButton);
    list.append(row);
  });

  count.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  empty.hidden = tasks.length > 0;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const taskText = input.value.trim();

  if (!taskText) {
    message.textContent = "Please enter a task before adding it.";
    input.focus();
    return;
  }

  tasks.push(taskText);
  save();
  render();
  input.value = "";
  input.focus();
  message.textContent = "Task added and saved.";
});

load();
render();
