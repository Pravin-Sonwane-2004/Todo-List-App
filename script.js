const input = document.getElementById("task-input");
const add = document.getElementById("add-btn");
const list = document.getElementById("task-list");

add.addEventListener("click", addTask);

function addTask() {

    const taskText = input.value;

    const li = document.createElement("li");

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "❤️";

    li.textContent = taskText;
    li.appendChild(deletebtn);

    list.appendChild(li);

    deletebtn.addEventListener("click", function () {
        li.remove();
    });

    input.value = "";
}