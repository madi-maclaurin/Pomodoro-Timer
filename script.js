let timer = null;
let minutes = 25;
let seconds = 0;
let isPaused = true;
let enteredTime = 25;

let initialMinutes = minutes; // store original timer length
let totalSeconds = minutes * 60 + seconds;

function startTimer() {
    if (!timer) {
        timer = setInterval(updateTimer, 1000);
    }
}

function updateTimer() {
    const progressImg = document.getElementById('progress-img');
    const timerElement = document.getElementById('timer');
    timerElement.textContent = formatTime(minutes, seconds);

    if (!isPaused) {
        if (minutes === 0 && seconds === 0) {
            clearInterval(timer);
            timer = null;
            timerElement.classList.add('alarm');
            document.getElementById('pauseResumeBtn').textContent = 'start';
            isPaused = true;
        } else {
            if (seconds > 0) {
                seconds--;
            } else {
                seconds = 59;
                minutes--;
            }

            // Update totalSeconds for progress calculation
            totalSeconds = minutes * 60 + seconds;

            // Update progress image
            const progress = totalSeconds / (initialMinutes * 60);
            if (progress > 0.5) {
                progressImg.src = 'plant-shoot.png';
            } else if (progress > 0.1) {
                progressImg.src = 'green-tree.png';
            } else {
                progressImg.src = 'flower-tree.png';
            }
        }
    }
}

function formatTime(minutes, seconds) {
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function togglePauseResume() {
    const btn = document.getElementById('pauseResumeBtn');
    if (btn.textContent === 'start') {
        startTimer();
        isPaused = false;
        btn.textContent = 'pause';
    } else if (isPaused) {
        isPaused = false;
        btn.textContent = 'pause';
    } else {
        isPaused = true;
        btn.textContent = 'resume';
    }
}

function restartTimer() {
    clearInterval(timer);
    timer = null;
    minutes = enteredTime || 15;
    seconds = 0;
    initialMinutes = minutes; // reset initialMinutes
    totalSeconds = minutes * 60 + seconds;
    isPaused = true;
    const timerElement = document.getElementById('timer');
    timerElement.textContent = formatTime(minutes, seconds);
    timerElement.classList.remove('alarm');
    document.getElementById('pauseResumeBtn').textContent = 'start';
    document.getElementById('progress-img').src = './images/start.png';
}

// Show input box when clicking "Customise Timer"
function showCustomTimeInput() {
    document.getElementById('customTimeContainer').style.display = 'block';
    document.getElementById('customTimeInput').focus();
}

// Handle Enter key in custom time input
document.getElementById('customTimeInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        const newTime = parseInt(this.value);
        if (!isNaN(newTime) && newTime > 0) {
            enteredTime = newTime;
            minutes = enteredTime;
            seconds = 0;
            initialMinutes = minutes; // reset initialMinutes
            totalSeconds = minutes * 60 + seconds;
            isPaused = true;
            clearInterval(timer);
            timer = null;
            const timerElement = document.getElementById('timer');
            timerElement.textContent = formatTime(minutes, seconds);
            timerElement.classList.remove('alarm');
            document.getElementById('pauseResumeBtn').textContent = 'start';
            document.getElementById('progress-img').src = './images/start.png';
            document.getElementById('customTimeContainer').style.display = 'none';
            this.value = '';
        } else {
            alert('Please enter a number greater than 0.');
        }
    }
});

// Attach button listeners
document.getElementById('pauseResumeBtn').addEventListener('click', togglePauseResume);
document.getElementById('restartBtn').addEventListener('click', restartTimer);
document.getElementById('setTimeBtn').addEventListener('click', showCustomTimeInput);


const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    const task = inputBox.value.trim();
    if (!task) {
        alert("what is your new task?");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span>${task}</span>
        </label>
        <span class="edit-btn">Edit</span>
        <span class="delete-btn">Delete</span>
    `;
    listContainer.appendChild(li);
    inputBox.value = "";

    // grab elements for this task
    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const taskSpan = li.querySelector("span");
    const deleteBtn = li.querySelector(".delete-btn");

    // checkbox toggle
    checkbox.addEventListener("click", function () {
        li.classList.toggle("completed", checkbox.checked);
        updateCounters();
    });

    // edit task
    editBtn.addEventListener("click", function () {
        const update = prompt("Edit task:", taskSpan.textContent);
        if (update !== null) {
            taskSpan.textContent = update;
            li.classList.remove("completed");
            checkbox.checked = false;
            updateCounters();
        }
    });

    // delete task
    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this task?")) {
            li.remove();
            updateCounters();
        }
    });

    updateCounters();
}

const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

function updateCounters() {
    const completedTasks = document.querySelectorAll(".completed").length;
    const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = uncompletedTasks;
}
