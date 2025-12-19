const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const saveTasks = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
};

const renderTasks = () => {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item flex items-center justify-between p-4 border-b border-gray-200 ${task.completed ? 'completed' : ''}`;
        li.dataset.index = index;

        const taskText = document.createElement('span');
        taskText.className = 'flex-grow cursor-pointer';
        taskText.textContent = task.text;
        taskText.addEventListener('click', () => toggleComplete(index));

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'flex items-center gap-3';

        const completeButton = document.createElement('button');
        completeButton.innerHTML = task.completed 
            ? `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-500 hover:text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>` 
            : `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-500 hover:text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>`;
        completeButton.title = task.completed ? 'Mark as Incomplete' : 'Mark as Complete';
        completeButton.addEventListener('click', () => toggleComplete(index));

        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500 hover:text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>`;
        deleteButton.title = 'Delete Task';
        deleteButton.addEventListener('click', () => deleteTask(index));

        actionsDiv.appendChild(completeButton);
        actionsDiv.appendChild(deleteButton);
        li.appendChild(taskText);
        li.appendChild(actionsDiv);
        taskList.appendChild(li);
    });
};

const addTask = (text) => {
    if (text.trim() === '') {
        console.warn("Cannot add an empty task.");
        return;
    }
    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
};

const toggleComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
};

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addTask(taskInput.value);
    taskInput.value = '';
    taskInput.focus();

    
});

renderTasks();

