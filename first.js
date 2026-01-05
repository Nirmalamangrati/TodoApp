const input = document.getElementById("input");
const statusSelect = document.getElementById("status");
const submit = document.getElementById("submit");
const tbody = document.querySelector("#todotable tbody");

let todos = [];
let editIndex = -1;

function renderTodos() {
  tbody.innerHTML = "";
  todos.forEach((todo, index) => {
    const row = document.createElement("tr");

    const tdTitle = document.createElement("td");
    tdTitle.textContent = todo.title;

    const tdStatus = document.createElement("td");
    tdStatus.textContent = todo.status;
    tdStatus.className = todo.status.toLowerCase();

    const tdActions = document.createElement("td");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      input.value = todo.title;
      statusSelect.value = todo.status;
      editIndex = index;
      submit.textContent = "Update";
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      todos.splice(index, 1);
      renderTodos();
    };

    tdActions.append(editBtn, deleteBtn);
    row.append(tdTitle, tdStatus, tdActions);
    tbody.appendChild(row);
  });
}

submit.addEventListener("click", () => {
  const title = input.value.trim();
  const status = statusSelect.value;

  if (!title) {
    alert("Please enter a title");
    return;
  }

  if (editIndex >= 0) {
    todos[editIndex] = { title, status };
    editIndex = -1;
    submit.textContent = "Submit";
  } else {
    todos.push({ title, status });
  }

  input.value = "";
  statusSelect.value = "pending";
  renderTodos();
});
