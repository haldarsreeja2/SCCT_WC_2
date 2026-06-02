const mainTime = document.getElementById("mainTime");
const msDisplay = document.getElementById("ms");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");
const clearBtn = document.getElementById("clearBtn");

const progress = document.querySelector(".progress");

let startTime = 0;
let elapsed = 0;
let timer = null;

const circumference = 911;

function updateTime() {

    const current = Date.now() - startTime + elapsed;

    const hours = Math.floor(current / 3600000);
    const minutes = Math.floor((current % 3600000) / 60000);
    const seconds = Math.floor((current % 60000) / 1000);
    const milliseconds = Math.floor((current % 1000) / 10);

    mainTime.textContent =
        `${String(hours).padStart(2,"0")}:` +
        `${String(minutes).padStart(2,"0")}:` +
        `${String(seconds).padStart(2,"0")}`;

    msDisplay.textContent =
        "." + String(milliseconds).padStart(2,"0");

    const rotationValue =
        (current / 1000) % 60;

    const offset =
        circumference -
        (rotationValue / 60) * circumference;

    progress.style.strokeDashoffset = offset;
}

startBtn.addEventListener("click", () => {

    if(timer) return;

    startTime = Date.now();

    timer = setInterval(updateTime,10);
});

pauseBtn.addEventListener("click", () => {

    if(!timer) return;

    clearInterval(timer);

    elapsed += Date.now() - startTime;

    timer = null;
});

resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    timer = null;

    elapsed = 0;

    mainTime.textContent = "00:00:00";
    msDisplay.textContent = ".00";

    progress.style.strokeDashoffset =
    circumference;
});

lapBtn.addEventListener("click", () => {

    if(!timer) return;

    const lap = document.createElement("li");

    lap.innerHTML = `
    <span>Lap ${laps.children.length + 1}</span>
    <span>${mainTime.textContent}${msDisplay.textContent}</span>
    `;

    laps.prepend(lap);
});

clearBtn.addEventListener("click", () => {
    laps.innerHTML = "";
});