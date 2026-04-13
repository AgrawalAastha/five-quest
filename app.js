let tasks = [];
let points = 0;

const input = document.getElementById("input");
const tasksDiv = document.getElementById("tasks");
const player = document.getElementById("player");

const doneEl = document.getElementById("done");
const pointsEl = document.getElementById("points");
const flag = document.getElementById("flag");

document.getElementById("addBtn").onclick = addTask;

// ➕ ADD TASK
function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const activeTasks = tasks.filter(t => !t.done).length;

  if (activeTasks >= 5) {
    alert("Only 5 active tasks allowed");
    return;
  }

  tasks.push({ text, done: false });
  input.value = "";

  render();
}

// ✅ TOGGLE TASK (complete + undo)
function toggleTask(index) {
  const task = tasks[index];
  const completedBefore = tasks.filter(t => t.done).length;

  if (task.done) {
    // UNDO
    task.done = false;

    if (completedBefore > 5 && points > 0) {
      points -= 10;
    }

  } else {
    // COMPLETE
    task.done = true;

    const completedAfter = completedBefore + 1;

    if (completedAfter > 5) {
      points += 10;
    }
  }

  render();
}

// ❌ DELETE TASK
function deleteTask(index) {
  const task = tasks[index];

  if (task.done) {
    const completedBefore = tasks.filter(t => t.done).length;

    if (completedBefore > 5 && points > 0) {
      points -= 10;
    }
  }

  tasks.splice(index, 1);
  render();
}

// 🎨 RENDER TASK LIST
function renderTasks() {
  tasksDiv.innerHTML = "";

  tasks.forEach((t, i) => {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.justifyContent = "space-between";
    wrapper.style.alignItems = "center";

    const taskText = document.createElement("div");
    taskText.className = "task";
    taskText.textContent = (t.done ? "■ " : "□ ") + t.text;

    taskText.onclick = () => toggleTask(i);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = () => deleteTask(i);

    wrapper.appendChild(taskText);
    wrapper.appendChild(deleteBtn);

    tasksDiv.appendChild(wrapper);
  });
}

// 🏃 MOVE PLAYER + UPDATE TRACK
function renderTrack() {
  const steps = document.querySelectorAll(".step");
  const completedCount = tasks.filter(t => t.done).length;

  steps.forEach((step, i) => {
    if (i < completedCount) {
      step.classList.add("done");
    } else {
      step.classList.remove("done");
    }
  });

  const position = Math.min(completedCount, 5);
  player.style.left = `${position * 40}px`;

  if (completedCount >= 5) {
    flag.style.display = "inline";
  } else {
    flag.style.display = "none";
  }
}

// 🔄 MAIN RENDER
function render() {
  const completedCount = tasks.filter(t => t.done).length;

  renderTasks();
  renderTrack();

  doneEl.textContent = completedCount;
  pointsEl.textContent = points;
}

// 🚀 INIT
render();
