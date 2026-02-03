document.querySelector("#push").onclick = function () {
  const taskInput = document.querySelector("#newtask input");
  const tasksContainer = document.querySelector("#tasks");

  if (taskInput.value.length === 0) {
    alert("Please Enter a Task!");
  } else {
    tasksContainer.innerHTML += `
      <div class="flex justify-between items-center mb-2 p-2 bg-gray-100 rounded">
        <span>${taskInput.value}</span>
        <button class="delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    taskInput.value = "";

    var current_tasks = document.querySelectorAll(".delete");
    for (var i = 0; i < current_tasks.length; i++) {
      current_tasks[i].onclick = function () {
        this.parentNode.remove();
      };
    }

    var tasks = document.querySelectorAll(".tasks");
    for (var i = 0; i < tasks.length; i++) {
      tasks[i].onclick = function () {
        this.classList.toggle("completed");
      };
    }
  }
};
