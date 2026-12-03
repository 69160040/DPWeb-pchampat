const listContainer = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function getTodosFromCookie() {
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  for (const cookie of cookies) {
    const eqIndex = cookie.indexOf("=");
    if (eqIndex === -1) continue;
    const name = cookie.slice(0, eqIndex);
    if (name === COOKIE_NAME) {
      const rawValue = decodeURIComponent(cookie.slice(eqIndex + 1));
      try {
        const parsed = JSON.parse(rawValue);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
  }
  return [];
}

function saveTodosToCookie() {
  const items = Array.from(listContainer.children).map((el) => el.textContent);
  const encoded = encodeURIComponent(JSON.stringify(items));
  document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
}

function createTodoElement(text) {
  const item = document.createElement("div");
  item.textContent = text;
  item.addEventListener("click", () => {
    const confirmed = confirm("Do you want to remove this to-do item?");
    if (confirmed) {
      item.remove();
      saveTodosToCookie();
    }
  });
  return item;
}

function loadTodos() {
  listContainer.innerHTML = "";
  const todos = getTodosFromCookie();
  todos.forEach((text) => {
    listContainer.appendChild(createTodoElement(text));
  });
}

newBtn.addEventListener("click", () => {
  const input = prompt("Enter a new TO DO:");
  if (input === null) return;
  const trimmed = input.trim();
  if (trimmed === "") return;

  const todoEl = createTodoElement(trimmed);
  listContainer.prepend(todoEl);
  saveTodosToCookie();
});

loadTodos();
