const url = "https://jsonplaceholder.typicode.com/todos";
const list = document.getElementById("todo-list");
const btn = document.querySelector("#todo-form");
const input = document.querySelector("#add");

async function getData() {
  try {
    const res = await fetch(url + "?_limit=10");

    if (!res.ok) {
      throw new Error("Network response is not ok");
    }

    const data = await res.json();

    data.forEach((todo) => {
      addElement(todo);
    });
  } catch (error) {
    list.innerHTML =
      "<p style='color: red;'>Failed to load todos. Please try again later.</p>";
  }
}

const addElement = (todo) => {
  const div = document.createElement("div");
  div.classList.add("todo-item");
  div.dataset.id = todo.id;
  if (todo.completed) div.classList.add("done");

  div.textContent = todo.title;
  list.appendChild(div);
};

async function postElements(e) {
  e.preventDefault();

  const newJson = {
    title: input.value,
    completed: true,
  };
  await fetch(url, {
    method: "POST",
    body: JSON.stringify(newJson),
    headers: {
      "Content-type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      addElement(data);
      input.value = "";
    });
}

function toggleElements(e) {
  if (e.target.classList.contains("todo-item")) {
    e.target.classList.toggle("done");
  }
  const id = e.target.dataset.id;
  const isCompleted = e.target.classList.contains("done");

  if (id) {
    updateToDo(id, isCompleted);
  }
}

const updateToDo = (id, completed) => {
  fetch(`${url}/${id}`, {
    method: "PUT",
    body: JSON.stringify({ completed }),
    headers: {
      "Content-type": "application/json",
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error(
          `Server error: ${res.status}. Note: IDs > 200 won't work on this mock API.`,
        );
      }
      return res.json();
    })
    .then((data) => console.log("Updated successfully:", data))
    .catch((err) => console.warn(err.message));
};

const deleteElements = (e) => {
  if (e.target.classList.contains("todo-item")) {
    const id = e.target.dataset.id;
    fetch(`${url}/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => e.target.remove());
  }
};

const init = () => {
  getData();
  btn.addEventListener("submit", postElements);
  list.addEventListener("click", toggleElements);
  list.addEventListener("dblclick", deleteElements);
};

init();
