from flask import Flask, render_template, request, jsonify
import sqlite3
from datetime import datetime

app = Flask(__name__)
DB_NAME = "iron_track.db"

def init_db():
    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS workouts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                workout_date TEXT UNIQUE,
                split_name TEXT,
                is_rest_day BOOLEAN,
                notes TEXT
            )
        ''')
        conn.commit()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/workouts', methods=['GET'])
def get_workouts():
    month = request.args.get('month') # YYYY-MM
    with sqlite3.connect(DB_NAME) as conn:
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        if month:
            cursor.execute("SELECT * FROM workouts WHERE workout_date LIKE ?", (f"{month}%",))
        else:
            cursor.execute("SELECT * FROM workouts")
        rows = cursor.fetchall()
        return jsonify([dict(row) for row in rows])

@app.route('/api/workouts', methods=['POST'])
def save_workout():
    data = request.json
    date = data.get('date')
    split = data.get('split')
    is_rest = data.get('is_rest', False)
    notes = data.get('notes', '')

    with sqlite3.connect(DB_NAME) as conn:
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO workouts (workout_date, split_name, is_rest_day, notes)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(workout_date) DO UPDATE SET
            split_name=excluded.split_name,
            is_rest_day=excluded.is_rest_day,
            notes=excluded.notes
        ''', (date, split, is_rest, notes))
        conn.commit()
    return jsonify({"status": "success"})

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
