# 🏋️‍♂️ IronTrack

IronTrack is a premium, minimalist workout calendar application designed specifically for gym-goers to track their daily splits and rest days. Built with Python (Flask) and SQLite, it offers a sleek, modern interface with glassmorphism aesthetics.

## ✨ Features

- **Dynamic Calendar**: Interactive calendar view to browse workouts by month.
- **Split Tracking**: Quickly log your daily workout splits (e.g., Push, Pull, Legs).
- **Rest Day Toggle**: Easily mark days off to monitor recovery.
- **Personal Notes**: Add notes for each session to track PRs, intensity, or feelings.
- **Persistent Storage**: All data is stored locally using a robust SQLite database.
- **Premium UI**: Dark mode, glassmorphism, and smooth animations for a superior user experience.

## 🛠️ Tech Stack

- **Backend**: Python 3.x, Flask
- **Database**: SQLite3
- **Frontend**: HTML5, Vanilla CSS3 (Custom Design), JavaScript (ES6+)
- **Typography**: Outfit (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Python 3.x installed on your machine.
- `pip` (Python package manager).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/iron-track.git
   cd iron-track
   ```

2. **Install dependencies**:
   ```bash
   pip install flask
   ```

3. **Run the application**:
   ```bash
   python app.py
   ```

4. **Access the app**:
   Open your browser and navigate to `http://127.0.0.1:5000`.

## 📂 Project Structure

```text
iron_track/
├── app.py              # Flask server and database logic
├── iron_track.db       # SQLite database (generated on first run)
├── static/
│   ├── css/
│   │   └── style.css   # Modern premium styles
│   └── js/
│       └── calendar.js # Frontend calendar logic
├── templates/
│   └── index.html      # Main application page
└── README.md           # Project documentation
```

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

---
*Built with ❤️ for the fitness community.*
