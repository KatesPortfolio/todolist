const addButton = document.getElementById("add-button");
const listContainer = document.getElementById("list-container");

addButton.addEventListener("click", function () {
  const input = document.getElementById("input-box");
  const inputValue = input.value;

  if (!inputValue) {
    alert("you didnt write anything");
    return;
  }

  const list = document.createElement("li");
  list.innerHTML = `
    <label>
        <input type="checkbox">
        <span>${inputValue}</span>
        </label>
        <button id="deleteButton">Delete</button>`;
  listContainer.appendChild(list);
  input.value = "";
});

deleteButton.addEventListener("click", function () {
    console.log("hej")
});
