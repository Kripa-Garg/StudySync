# StudySync – Decentralized Focus & Pomodoro Battle Arena 🎯

**StudySync** is a gamified study platform designed to make focused learning more engaging, interactive, and motivating. It introduces a competitive study environment where users can participate in virtual study rooms, follow Pomodoro sessions, manage study tasks, set daily goals, earn focus points, and track their productivity.

The idea behind StudySync is simple: make studying less lonely and more rewarding through gamification.

## ✨ Key Features

- **Pomodoro Timer:** A 25-minute study timer with start, pause, and reset controls.
- **Demo Mode:** A 10-second timer mode for quickly testing the application. Demo sessions also earn points and are recorded.
- **Virtual Study Rooms:** Create and join study rooms using room codes (simulated: a code works only in the browser that created it).
- **Task Manager:** Add, complete, and delete study tasks, with a count of tasks remaining.
- **Daily Study Goals:** Set a daily target in minutes (default: 120) and track progress with a progress bar.
- **Weekly Study Analytics:** Visualize focus time and completed study sessions over the last seven days.
- **Focus Points:** Earn 25 points for every completed study session.
- **Distraction Tracker:** Keep track of distractions during study sessions.
- **Leaderboard:** Compare focus points with sample players.
- **Session History:** View completed sessions along with their dates, times, and earned points.
- **Progress Tracking:** Automatically save study progress using browser LocalStorage.
- **Reset Progress:** Clear points, sessions, distractions, and session history. Tasks and your daily goal are kept.

## 📸 Application Screenshot

### StudySync Dashboard

<img width="100%" alt="StudySync Dashboard" src="https://github.com/user-attachments/assets/bece6f49-4064-4ad6-8149-e80c59ca75fa" />

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6 Modules) | Application functionality |
| LocalStorage | Client-side data persistence |
| Git & GitHub | Version control and project hosting |

## 📁 Project Structure

```text
StudySync/
│
├── index.html
├── style.css
│
├── js/
│   ├── app.js
│   ├── timer.js
│   ├── rooms.js
│   ├── focus.js
│   ├── leaderboard.js
│   ├── history.js
│   ├── tasks.js
│   ├── goals.js
│   └── analytics.js
│
├── docs/
│   └── project-overview.md
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run StudySync locally.

### Prerequisites

- Visual Studio Code
- A modern web browser
- Live Server extension for VS Code

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Kripa-Garg/StudySync.git
```

2. Navigate to the project directory:

```bash
cd StudySync
```

3. Open the folder in Visual Studio Code.
4. Install the Live Server extension if you haven't already.
5. Right-click `index.html` and select **Open with Live Server**.
6. The StudySync application will open in your browser.

Alternatively, run it using Python:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500` in your browser.

## ⚙️ How It Works

1. Open the application in your browser.
2. Start a Pomodoro study session.
3. Use the pause or reset controls whenever required.
4. Complete a session to earn 25 focus points.
5. Add study tasks and mark them as completed.
6. Set a daily study goal and monitor your progress.
7. Track your weekly focus time and completed sessions through analytics.
8. Record distractions and review your session history.
9. Check the leaderboard to compare your progress.
10. Create or join a virtual study room using a room code.

## 💾 Data Storage

The current prototype uses browser LocalStorage to maintain:

- Focus points
- Completed study sessions
- Distraction count
- Session history
- Study tasks
- Daily study goals
- Room and user information

This allows supported user data to remain available after refreshing the browser on the same device and browser.

## 🔮 Future Enhancements

The following features are planned for future development:

- Real-time multiplayer study rooms using WebSockets.
- Backend integration and database management.
- User authentication and individual profiles.
- Camera-based attention monitoring with user consent.
- Real-time leaderboard synchronization.
- Competitive focus battles and reward mechanisms.
- Advanced productivity analytics and study reports.
- Cloud-based synchronization across devices.

## 📌 Current Project Status

StudySync is currently a **functional frontend prototype**.

The following features have been implemented:

- Pomodoro timer with demo mode.
- Virtual study room creation and joining simulation.
- Focus-point and distraction tracking.
- Leaderboard with sample players.
- Study session history.
- Task management.
- Daily study goals and progress tracking.
- Weekly productivity analytics.
- LocalStorage-based data persistence.

Backend services, real-time multiplayer functionality, database integration, authentication, and camera-based attention monitoring are planned enhancements and are not yet implemented.

## 👩‍💻 Contributors

Developed as a Software Engineering project.

**Repository:** [StudySync – GitHub](https://github.com/Kripa-Garg/StudySync)

---

*Study smarter. Stay focused. Grow together.* 🚀
