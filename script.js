let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function renderHabits() {
    const list = document.getElementById("habitList");
    list.innerHTML = "";

    habits.forEach((habit, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${habit.done ? 'completed' : ''}">
                ${habit.name}
            </span>
            <div>
                <button onclick="toggleHabit(${index})">✔</button>
                <button onclick="deleteHabit(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function addHabit() {
    const input = document.getElementById("habitInput");
    const name = input.value.trim();

    if (name === "") return;

    habits.push({ name: name, done: false });
    input.value = "";

    saveHabits();
    renderHabits();
}

function toggleHabit(index) {
    habits[index].done = !habits[index].done;
    saveHabits();
    renderHabits();
}

function deleteHabit(index) {
    habits.splice(index, 1);
    saveHabits();
    renderHabits();
}

renderHabits();