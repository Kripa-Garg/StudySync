
import {
    startTimer,
    pauseTimer,
    resetTimer,
    setTimerMode
} from "./timer.js";

import {
    completeSession,
    recordDistraction,
    resetProgress
} from "./focus.js";

import {
    createRoom,
    joinRoom
} from "./rooms.js";

import {
    initTasks
} from "./tasks.js";

import {
    initGoals
} from "./goals.js";

import {
    refreshAnalytics
} from "./analytics.js";

import {
    displayHistory
} from "./history.js";

// TIMER CONTROLS

document.getElementById("startBtn").addEventListener("click", () => {
    startTimer((durationSeconds) => {
        completeSession(durationSeconds);
    });
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    pauseTimer();
});

document.getElementById("resetBtn").addEventListener("click", () => {
    resetTimer();
});

// TIMER MODES

document.getElementById("normalMode").addEventListener("click", () => {
    setTimerMode("normal");

    document.getElementById("normalMode").classList.add("active");
    document.getElementById("demoMode").classList.remove("active");
});

document.getElementById("demoMode").addEventListener("click", () => {
    setTimerMode("demo");

    document.getElementById("demoMode").classList.add("active");
    document.getElementById("normalMode").classList.remove("active");
});

// FOCUS TRACKER

document.getElementById("distractionBtn").addEventListener("click", () => {
    recordDistraction();
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
    resetProgress();
});

// STUDY ROOM

document.getElementById("createRoomBtn").addEventListener("click", () => {
    createRoom();
});

document.getElementById("joinRoomBtn").addEventListener("click", () => {
    joinRoom();
});

// NEW FEATURES

initTasks();
initGoals();

displayHistory();
refreshAnalytics();
