
const GOAL_KEY = "studysyncDailyGoal";
const HISTORY_KEY = "studysyncHistory";

function getTodayFocusSeconds() {
    let history = [];

    try {
        history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
        history = [];
    }

    const today = new Date().toLocaleDateString();

    return history.reduce((total, session) => {
        if (session.timestamp) {
            const sessionDate = new Date(session.timestamp)
                .toLocaleDateString();

            if (sessionDate === today) {
                return total + (Number(session.durationSeconds) || 0);
            }
        } else if (session.date === today) {
            // Older sessions did not store duration.
            return total;
        }

        return total;
    }, 0);
}

export function refreshGoal() {
    const target = Number(localStorage.getItem(GOAL_KEY)) || 120;
    const seconds = getTodayFocusSeconds();
    const minutes = seconds / 60;

    const percentage = Math.min((minutes / target) * 100, 100);

    const progressText = document.getElementById("goalProgressText");
    const percentText = document.getElementById("goalPercent");
    const progressFill = document.getElementById("goalProgressFill");
    const message = document.getElementById("goalMessage");

    if (!progressText || !percentText || !progressFill) return;

    progressText.textContent =
        `${minutes.toFixed(1)} / ${target} minutes`;

    percentText.textContent = `${Math.round(percentage)}%`;
    progressFill.style.width = `${percentage}%`;

    if (percentage >= 100) {
        message.textContent = "Amazing! You achieved your daily goal! 🎉";
    } else {
        message.textContent =
            `${Math.max(0, target - minutes).toFixed(1)} minutes left to reach your goal!`;
    }
}

export function initGoals() {
    const input = document.getElementById("goalInput");
    const button = document.getElementById("saveGoalBtn");

    if (!input || !button) return;

    const savedGoal = Number(localStorage.getItem(GOAL_KEY)) || 120;
    input.value = savedGoal;

    button.addEventListener("click", () => {
        const target = Number(input.value);

        if (!Number.isFinite(target) || target < 1 || target > 1440) {
            alert("Please enter a goal between 1 and 1440 minutes.");
            return;
        }

        localStorage.setItem(GOAL_KEY, target);
        refreshGoal();
        alert("Your daily study goal has been saved!");
    });

    refreshGoal();
}
