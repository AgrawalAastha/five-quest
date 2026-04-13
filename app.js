let tasks = [];
let completedCount = 0;
let points = 0;

const input = document.getElementById("input");
const tasksDiv = document.getElementById("tasks");
const player = document.getElementById("player");

const doneEl = document.getElementById("done");
const pointsEl = document.getElementById("points");
const flag = document.getElementById("flag");

document.getElementById("addBtn").onclick = addTask;

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const active = tasks.filter(t => !t.done).length;

  if (active >= 5) return;

  tasks.push({ text, done: false });
  input.value = "";

  render();
}

function toggleTask(index) {
  const task = tasks[index];

  if (!task.done) {
    task.done = true;
    completedCount++;

    if (completedCount > 5) {
      points += 10;
    }
  }

  render();
}

function render() {
  renderTasks();
  renderTrack();

  doneEl.textContent = completedCount;
  pointsEl.textContent = points;
}

function renderTasks() {
  tasksDiv.innerHTML = "";

  tasks.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "task";
    el.textContent = (t.done ? "■ " : "□ ") + t.text;
    el.onclick = () => toggleTask(i);
    tasksDiv.appendChild(el);
  });
}

function renderTrack() {
  const steps = document.querySelectorAll(".step");

  steps.forEach((step, i) => {
    if (i < completedCount) {
      step.classList.add("done");
    } else {
      step.classList.remove("done");
    }
  });

  // Move player
  const position = Math.min(completedCount, 5);
  player.style.left = `${position * 40}px`;

  // Show flag when done
  if (completedCount >= 5) {
    flag.style.display = "inline";
  }
}

render();