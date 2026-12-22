
// ===================================
// 1. TASK MANAGER
// ===================================

function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    let span = document.createElement("span");
    span.textContent = task;

    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed");
        updateProgress();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateProgress();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateProgress();
}


// ===================================
// 2. DASHBOARD & PROGRESS TRACKER
// ===================================

function updateProgress() {

    let tasks = document.querySelectorAll("#taskList li");

    let total = tasks.length;

    let completed = document.querySelectorAll(
        "#taskList .task-checkbox:checked"
    ).length;

    let pending = total - completed;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Progress Tracker
    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("progressText").textContent =
        percentage + "% Completed";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    // Dashboard Summary Cards
    document.getElementById("dashboardTotalTasks").textContent = total;

    document.getElementById("dashboardCompletedTasks").textContent = completed;

    document.getElementById("dashboardPendingTasks").textContent = pending;
}


// ===================================
// 3. TIMETABLE
// ===================================

function addSchedule() {

    let subject = document.getElementById("subject").value.trim();

    let start = document.getElementById("startTime").value;

    let end = document.getElementById("endTime").value;

    if (subject === "" || start === "" || end === "") {
        alert("Please fill all the details!");
        return;
    }

    if (end <= start) {
        alert("End time must be after start time!");
        return;
    }

    let schedule = document.createElement("div");

    schedule.className = "schedule-card";

    let details = document.createElement("span");

    details.textContent = subject + " | " + start + " - " + end;

    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function() {
        schedule.remove();
    };

    schedule.appendChild(details);
    schedule.appendChild(deleteBtn);

    document.getElementById("scheduleList").appendChild(schedule);

    document.getElementById("subject").value = "";
    document.getElementById("startTime").value = "";
    document.getElementById("endTime").value = "";
}


// ===================================
// 4. FOCUS TIMER
// ===================================

let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function setTimer() {

    pauseTimer();

    let minutes = Number(document.getElementById("minutes").value);
    let seconds = Number(document.getElementById("seconds").value);

    if (
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        minutes < 0 || minutes > 180 ||
        seconds < 0 || seconds > 59 ||
        (minutes === 0 && seconds === 0)
    ) {
        alert("Enter a valid time!");
        return;
    }

    timeLeft = minutes * 60 + seconds;

    updateTimerDisplay();
}

function startTimer() {

    if (timerInterval !== null) return;

    if (timeLeft <= 0) {
        alert("Please set your study time!");
        return;
    }

    timerInterval = setInterval(function() {

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {
            pauseTimer();
            alert("Focus session completed! Great job! 💜");
        }

    }, 1000);
}

function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {

    pauseTimer();
    setTimer();
}


// ===================================
// 5. STUDY NOTES
// ===================================

function addNote() {

    let noteInput = document.getElementById("noteInput");

    let noteText = noteInput.value.trim();

    if (noteText === "") {
        alert("Please write something!");
        return;
    }

    let noteCard = document.createElement("div");

    noteCard.className = "note-card";

    let note = document.createElement("p");

    note.textContent = noteText;

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
        noteCard.remove();
    };

    noteCard.appendChild(note);
    noteCard.appendChild(deleteButton);

    document.getElementById("notesList").appendChild(noteCard);

    noteInput.value = "";
}


// ===================================
// 6. TODAY'S DATE
// ===================================

function updateTodayDate() {

    const today = new Date();

    document.getElementById("todayDate").textContent =
        today.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short"
        });
}


// ===================================
// 7. INITIALIZE STUDYMATE
// ===================================

document.getElementById("minutes").addEventListener("change", setTimer);

document.getElementById("seconds").addEventListener("change", setTimer);

updateTimerDisplay();

updateTodayDate();

updateProgress();
