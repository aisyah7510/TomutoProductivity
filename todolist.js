const STORAGE_KEY = 'tomuto_todo_tasks';
const DATE_KEY = 'tomuto_last_visit_date';

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    const today = new
Date().toDateString.localStorage.setItem(DATE_KEY, today);
}

function loadTasks() {
    const savedTasks = localStorage.getItem(DATE_KEY);
    const today = new 
Date().toDateString();

    if (lastVisitDate == today) {
    resetTasks();
    console.log("The task list has been reset.");
    return;
}
    if(savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
}

function resetTasks() {
    tasks = []; 

localStorage.removeItem(STORAGE_KEY);
    taskList.innerHTML = '';
    updateProgress();
}

function updateCurrentDate() {
    const now = new Date();
    const optionsDay = { weekday: 'long' };
    const dayOfWeek = now.toLocaleDateString('en-US', optionsDay);
    const optionsDate = { day: '2-digit' };
    const date = now.toLocaleDateString('en-US', optionsDate);
    const optionsMonthYear = { month: 'short', year: 'numeric' };
    const monthYear = now.toLocaleDateString('en-US', optionsMonthYear);
    
    document.getElementById('currentDayOfWeek').textContent = dayOfWeek;
    document.getElementById('currentDate').textContent = date;
    document.getElementById('currentMonthYear').textContent = formattedMonthYear;
}


const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const progressPercentage = document.getElementById('progressPercentage');
const progressBar = document.getElementById('progressBar');

let tasks = []; 


window.toggleTaskDone = function(taskId) {
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].isDone = !tasks[taskIndex].isDone;
        updateProgress();
    }
}

function createTaskElement(taskText, taskId, isDone = false) { 
    const taskItem = document.createElement('div');
    taskItem.classList.add('task-item');
    taskItem.setAttribute('data-id', taskId);

    taskItem.innerHTML = `
        <input type="checkbox" id="task-${taskId}" onchange="toggleTaskDone(${taskId})" ${isDone ? 'checked' : ''}>
        <label for="task-${taskId}">${taskText}</label>
    `;
    
    taskList.appendChild(taskItem);
}

function addTask() {
    const text = taskInput.value.trim();
    
    if (text === "") {
        alert("Type a task!");
        return;
    }

    const taskId = Date.now(); 
    
    tasks.push({
        id: taskId,
        text: text,
        isDone: false
    });

    createTaskElement(text, taskId);

    taskInput.value = '';
    
    updateProgress();
    saveTasks();
}

function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.isDone).length;
    
    let percentage = 0;
    if (totalTasks > 0) {
        percentage = Math.round((completedTasks / totalTasks) * 100);
    }
    
    progressPercentage.textContent=`${percentage}%`;
    progressBar.style.width=`${percentage}%`

}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        createTaskElement(task.text, task.id, task.isDone);
    });
    updateProgress();
}


addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});


document.addEventListener('DOMContentLoaded', () => {
    updateCurrentDate();
    loadTasks(); 
});