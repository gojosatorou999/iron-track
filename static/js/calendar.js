let currentDate = new Date();
let workoutData = {};

const calendarGrid = document.getElementById('calendarGrid');
const monthYearDisplay = document.getElementById('currentMonthYear');
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-btn');
const workoutForm = document.getElementById('workoutForm');

// Initialize
async function init() {
    await fetchWorkouts();
    renderCalendar();
}

async function fetchWorkouts() {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const res = await fetch(`/api/workouts?month=${year}-${month}`);
    const data = await res.json();
    
    workoutData = {};
    data.forEach(w => {
        workoutData[w.workout_date] = w;
    });
}

function renderCalendar() {
    calendarGrid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    monthYearDisplay.innerText = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentDate);
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Empty cells for alignment
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.classList.add('day-cell', 'empty');
        calendarGrid.appendChild(emptyCell);
    }
    
    // Day cells
    const today = new Date();
    for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const cell = document.createElement('div');
        cell.classList.add('day-cell');
        
        if (year === today.getFullYear() && month === today.getMonth() && d === today.getDate()) {
            cell.classList.add('today');
        }
        
        cell.innerHTML = `<div class="day-number">${d}</div>`;
        
        if (workoutData[dateStr]) {
            const w = workoutData[dateStr];
            const tag = document.createElement('div');
            tag.classList.add('split-tag');
            if (w.is_rest_day) tag.classList.add('rest-tag');
            tag.innerText = w.is_rest_day ? 'REST' : w.split_name;
            cell.appendChild(tag);
        }
        
        cell.addEventListener('click', () => openModal(dateStr));
        calendarGrid.appendChild(cell);
    }
}

function openModal(dateStr) {
    const w = workoutData[dateStr] || { split_name: '', is_rest_day: false, notes: '' };
    document.getElementById('selectedDate').value = dateStr;
    document.getElementById('modalDate').innerText = new Date(dateStr).toLocaleDateString('en-US', { dateStyle: 'long' });
    document.getElementById('splitInput').value = w.split_name;
    document.getElementById('restDayToggle').checked = w.is_rest_day;
    document.getElementById('notesInput').value = w.notes;
    
    modal.classList.remove('hidden');
}

closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

workoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const date = document.getElementById('selectedDate').value;
    const split = document.getElementById('splitInput').value;
    const is_rest = document.getElementById('restDayToggle').checked;
    const notes = document.getElementById('notesInput').value;
    
    const res = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, split, is_rest, notes })
    });
    
    if (res.ok) {
        modal.classList.add('hidden');
        await fetchWorkouts();
        renderCalendar();
    }
});

document.getElementById('prevBtn').addEventListener('click', async () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    await fetchWorkouts();
    renderCalendar();
});

document.getElementById('nextBtn').addEventListener('click', async () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    await fetchWorkouts();
    renderCalendar();
});

window.onclick = (event) => {
    if (event.target == modal) modal.classList.add('hidden');
}

init();
