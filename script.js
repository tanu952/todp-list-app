// 1. HTML ke elements ko JS me pakdo
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 2. Page load hote hi purane tasks dikha do
document.addEventListener('DOMContentLoaded', loadTasks);

// 3. Add button pe click ho toh kaam add karo
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
   if (e.key === 'Enter') {
      addTask();
   }
});

// 4. Add Task Function
function addTask() {
   const taskText = taskInput.value.trim();
   
   if (taskText === '') {
      alert('Bhai kuch toh likh!');
      return;
   }
   
   createTaskElement(taskText);
   saveTask(taskText);
   taskInput.value = ''; // Input khali kar do
}

// 5. Task ko screen pe dikhana
function createTaskElement(taskText, isCompleted = false) {
   const li = document.createElement('li');
   if (isCompleted) {
      li.classList.add('completed');
   }
   
   li.innerHTML = `
      <span onclick="toggleComplete(this)">${taskText}</span>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
   `;
   
   taskList.appendChild(li);
}

// 6. Task complete karna
function toggleComplete(spanElement) {
   const li = spanElement.parentElement;
   li.classList.toggle('completed');
   updateLocalStorage();
}

// 7. Task delete karna
function deleteTask(btnElement) {
   const li = btnElement.parentElement;
   li.remove();
   updateLocalStorage();
}

// 8. LocalStorage me save karna - Page refresh pe udd na jaye
function saveTask(taskText) {
   let tasks = getTasksFromStorage();
   tasks.push({ text: taskText, completed: false });
   localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasksFromStorage() {
   const tasks = localStorage.getItem('tasks');
   return tasks ? JSON.parse(tasks) : [];
}

function loadTasks() {
   const tasks = getTasksFromStorage();
   tasks.forEach(task => {
      createTaskElement(task.text, task.completed);
   });
}

function updateLocalStorage() {
   const allTasks = [];
   document.querySelectorAll('#taskList li').forEach(li => {
      allTasks.push({
         text: li.querySelector('span').textContent,
         completed: li.classList.contains('completed')
      });
   });
   localStorage.setItem('tasks', JSON.stringify(allTasks));
}
window.toggleComplete = function(spanElement) {
   const li = spanElement.parentElement;
   li.classList.toggle('completed');
   updateLocalStorage();
}