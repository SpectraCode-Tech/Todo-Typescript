interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const input = document.getElementById("todo-input") as HTMLInputElement;
const addBtn = document.getElementById("add-btn") as HTMLButtonElement;
const todoList = document.getElementById("todo-list") as HTMLUListElement;

let todos: Todo[] = [];

function renderTodos(): void {
  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;

    if (todo.completed) {
      textSpan.classList.add("completed-text");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.classList.add("completed-check");
    checkbox.onclick = () => {
      todo.completed = !todo.completed;
      renderTodos();
    };
    li.prepend(checkbox);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteTodo(todo.id);
    };

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

function saveToLocalStorage(): void {
  localStorage.setItem("my-todos", JSON.stringify(todos));
}

function addTodo(): void {
  const text = input.value.trim();
  if (text !== "") {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    todos.push(newTodo);
    input.value = "";
    renderTodos();
  }
  saveToLocalStorage();
}

function deleteTodo(id: number): void {
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
  saveToLocalStorage();
}

function loadFromLocalStorage(): void {
    const saved = localStorage.getItem('my-todos');
    if (saved) {
        todos = JSON.parse(saved);
        renderTodos();
    }
}

addBtn.addEventListener("click", addTodo);
loadFromLocalStorage();


