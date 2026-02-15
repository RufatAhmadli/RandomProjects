async function getUsers() {
  const res = await fetch("https://api.github.com/users");
  const data = await res.json();
  console.log(data);
  return data;
}

const addRandomInfo = async () => {
  let login = document.querySelector("#login");
  let avatar = document.querySelector("#avatar");
  let data_id = document.querySelector("#data_id");
  let image = document.querySelector("#image");
  const data = await getUsers();
  const randomIndex = Math.floor(Math.random() * 30);
  const user = data[randomIndex];
  setTimeout(() => {
    login.innerHTML = `<label>Login:</label><p>${user.login}</p>`;
    avatar.innerHTML = `<label>Avatar:</label><p>${user.repos_url}</p>`;
    data_id.innerHTML = `<label>Data_id:</label><p>${user.id}</p>`;
    image.innerHTML = `<img src="${user.avatar_url}" width="100">`;
  }, 2000);
};

// getUsers();

document.querySelector("#genBtn").addEventListener("click", addRandomInfo);
