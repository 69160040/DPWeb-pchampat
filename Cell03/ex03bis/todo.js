$(function () {
  const $list = $("#ft_list");
  const COOKIE_NAME = "ft_todo_list_jq";

  function getTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    for (const cookie of cookies) {
      const eqIndex = cookie.indexOf("=");
      if (eqIndex === -1) continue;
      const name = cookie.slice(0, eqIndex);
      if (name === COOKIE_NAME) {
        try {
          const parsed = JSON.parse(decodeURIComponent(cookie.slice(eqIndex + 1)));
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }
    }
    return [];
  }

  function saveTodosToCookie() {
    const items = $list.children("div").map(function () {
      return $(this).text();
    }).get();
    const encoded = encodeURIComponent(JSON.stringify(items));
    document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=31536000`;
  }

  function createTodoItem(text) {
    return $("<div>").text(text).on("click", function () {
      if (confirm("Do you want to remove this to-do item?")) {
        $(this).remove();
        saveTodosToCookie();
      }
    });
  }

  function loadTodos() {
    $list.empty();
    getTodosFromCookie().forEach(function (text) {
      $list.append(createTodoItem(text));
    });
  }

  $("#new-btn").on("click", function () {
    const input = prompt("Enter a new TO DO:");
    if (input === null) return;
    const trimmed = input.trim();
    if (trimmed === "") return;

    $list.prepend(createTodoItem(trimmed));
    saveTodosToCookie();
  });

  loadTodos();
});
