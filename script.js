// Get references to DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Add event listener to Add button
addBtn.addEventListener('click', addTask);

// (Optional) Add task when pressing Enter key
taskInput.addEventListener('keyup', function (event) {
  if (event.key === 'e') {
    addTask();
  }
});

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item (li)
  const li = document.createElement('li');
  li.classList.add('task-item');

  // Create span for the task text
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = taskText;

  // Toggle complete class when clicking text
  span.addEventListener('click', function () {
    span.classList.toggle('completed');
  });

  // Create delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Remove';
  deleteBtn.classList.add('delete-btn');

  // Delete task when clicking remove button
  deleteBtn.addEventListener('click', function () {
    taskList.removeChild(li);
  });
  taskInput.addEventListener('keyup', function (event) {
  if (event.key === 'd') {
    taskList.removeChild(li);
  }
});

  // Append span and button to li
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Append li to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
  taskInput.focus();
}
