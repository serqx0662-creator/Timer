const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let seconds = 0;
let intervalId = null;
let timeoutId = null;

function formatTime(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
}

startBtn.addEventListener("click", () => {
    if (intervalId !== null || timeoutId !== null) return;

    timeoutId = setTimeout(() => {
        intervalId = setInterval(() => {
            seconds++;
            display.textContent = formatTime(seconds);
        }, 1000);

        timeoutId = null;
    }, 100);
});

stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    clearTimeout(timeoutId);
    intervalId = null;
    timeoutId = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    clearTimeout(timeoutId);
    intervalId = null;
    timeoutId = null;

    seconds = 0;
    display.textContent = "00:00:00";
});
