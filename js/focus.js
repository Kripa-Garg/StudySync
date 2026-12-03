
import { updateLeaderboard } from "./leaderboard.js";

import {
    addSessionHistory
} from "./history.js";

import {
    refreshGoal
} from "./goals.js";

import {
    refreshAnalytics
} from "./analytics.js";

let focusPoints = Number(localStorage.getItem("focusPoints")) || 0;
let completedSessions = Number(localStorage.getItem("completedSessions")) || 0;
let distractions = Number(localStorage.getItem("distractions")) || 0;

function displayProgress() {
    document.getElementById("points").textContent = focusPoints;
    document.getElementById("sessions").textContent = completedSessions;
    document.getElementById("distractions").textContent = distractions;

    updateLeaderboard(focusPoints);
}

function saveProgress() {
    localStorage.setItem("focusPoints", focusPoints);
    localStorage.setItem("completedSessions", completedSessions);
    localStorage.setItem("distractions", distractions);
}

export function completeSession(durationSeconds = 1500) {
    completedSessions++;
    focusPoints += 25;

    saveProgress();

    addSessionHistory(25, durationSeconds);

    displayProgress();
    refreshGoal();
    refreshAnalytics();

    alert("Congratulations! You earned 25 Focus Points! ⭐");
}

export function recordDistraction() {
    distractions++;

    saveProgress();
    displayProgress();
}

export function resetProgress() {
    const confirmed = confirm(
        "Are you sure you want to reset all your progress?"
    );

    if (!confirmed) return;

    focusPoints = 0;
    completedSessions = 0;
    distractions = 0;

    saveProgress();

    localStorage.removeItem("studysyncHistory");

    displayProgress();

    // Refresh the new dashboard features.
    refreshGoal();
    refreshAnalytics();

    document.getElementById("sessionHistory").innerHTML =
        "<p class='empty-history'>No completed sessions yet. Start studying!</p>";

    alert("Your progress has been reset!");
}

displayProgress();
