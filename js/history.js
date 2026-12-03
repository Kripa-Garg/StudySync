
const HISTORY_KEY = "studysyncHistory";

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
        return [];
    }
}

function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function addSessionHistory(points, durationSeconds = 1500) {
    const history = getHistory();
    const now = new Date();

    const newSession = {
        id: Date.now(),
        number: history.length + 1,
        points: points,
        durationSeconds: durationSeconds,
        timestamp: now.toISOString(),
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString()
    };

    history.unshift(newSession);

    saveHistory(history);
    displayHistory();
}

export function displayHistory() {
    const history = getHistory();
    const historyList = document.getElementById("sessionHistory");

    if (!historyList) return;

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            "<p class='empty-history'>No completed sessions yet. Start studying!</p>";
        return;
    }

    history.forEach(session => {
        const item = document.createElement("div");
        item.className = "history-item";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = `Focus Session #${session.number}`;

        const date = document.createElement("small");
        date.textContent = `${session.date} • ${session.time}`;

        details.append(title, date);

        const score = document.createElement("span");
        score.className = "history-points";
        score.textContent = `+${session.points} pts`;

        item.append(details, score);
        historyList.appendChild(item);
    });
}
