
const HISTORY_KEY = "studysyncHistory";

function getHistory() {
    try {
        return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
        return [];
    }
}

export function refreshAnalytics() {
    const history = getHistory();

    const today = new Date();
    const days = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() - i);

        const key = date.toLocaleDateString();

        const sessions = history.filter(session => {
            if (!session.timestamp) return false;

            return new Date(session.timestamp).toLocaleDateString() === key;
        });

        const seconds = sessions.reduce(
            (sum, session) =>
                sum + (Number(session.durationSeconds) || 0),
            0
        );

        days.push({
            label: date.toLocaleDateString("en-US", {
                weekday: "short"
            }),
            minutes: seconds / 60,
            sessions: sessions.length
        });
    }

    const totalMinutes = days.reduce(
        (sum, day) => sum + day.minutes, 0
    );

    const totalSessions = days.reduce(
        (sum, day) => sum + day.sessions, 0
    );

    document.getElementById("weeklyMinutes").textContent =
        Math.round(totalMinutes);

    document.getElementById("weeklySessions").textContent =
        totalSessions;

    const chart = document.getElementById("weeklyChart");
    if (!chart) return;

    chart.innerHTML = "";

    const maxMinutes = Math.max(
        ...days.map(day => day.minutes),
        1
    );

    days.forEach(day => {
        const column = document.createElement("div");
        column.className = "chart-day";

        const barArea = document.createElement("div");
        barArea.className = "chart-bar-area";

        const bar = document.createElement("div");
        bar.className = "chart-bar";

        const height = day.minutes > 0
            ? Math.max((day.minutes / maxMinutes) * 100, 3)
            : 0;

        bar.style.height = `${height}%`;
        bar.title = `${day.minutes.toFixed(1)} minutes`;

        const label = document.createElement("small");
        label.textContent = day.label;

        barArea.appendChild(bar);
        column.append(barArea, label);
        chart.appendChild(column);
    });
}
