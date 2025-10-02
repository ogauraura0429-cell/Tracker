const list = document.getElementById("animeList");
const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

let animeData = JSON.parse(localStorage.getItem("animeList")) || [];

function saveData() {
  localStorage.setItem("animeList", JSON.stringify(animeData));
  render();
}

function render() {
  list.innerHTML = "";
  animeData.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.title}</strong>
      <span class="status status-${item.status}">${item.status}</span>
      <p>${item.memo || ""}</p>
      <button onclick="changeStatus(${index})">状態変更</button>
      <button onclick="deleteItem(${index})">削除</button>
    `;
    list.appendChild(li);
  });
}

function changeStatus(index) {
  const statuses = ["未視聴", "視聴中", "完了"];
  let current = statuses.indexOf(animeData[index].status);
  animeData[index].status = statuses[(current + 1) % statuses.length];
  saveData();
}

function deleteItem(index) {
  animeData.splice(index, 1);
  saveData();
}

addBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});
cancelBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
saveBtn.addEventListener("click", () => {
  const title = document.getElementById("titleInput").value;
  const status = document.getElementById("statusInput").value;
  const memo = document.getElementById("memoInput").value;
  if (title.trim() !== "") {
    animeData.push({ title, status, memo });
    saveData();
  }
  document.getElementById("titleInput").value = "";
  document.getElementById("memoInput").value = "";
  modal.classList.add("hidden");
});

render();
