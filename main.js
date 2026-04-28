const input = document.getElementById("inputtask")
const addBtn = document.getElementById("add-btn")
const tasklist = document.getElementById("tasklist")

addBtn.addEventListener("click", function() {
    if (input.value.trim() !== "") {
        const li = document.createElement("li"); 
        li.innerHTML = `
        <div class="task-item">
            <span>${input.value}</span>
            <div class="buttons">
                <button id="edit-btn">Edit</button>
                <button id="del-btn">Delete</button>
            </div>
        </div>`;
        tasklist.appendChild(li);

        // Delete listener
        const delBtn = li.querySelector("#del-btn");
        delBtn.addEventListener("click", function() {
            tasklist.removeChild(li);
        });

        // Edit listener
        const editBtn = li.querySelector("#edit-btn");
        editBtn.addEventListener("click", function() {
            const span = li.querySelector("span");
            const newText = prompt("Edit task:", span.textContent);
            if (newText !== null && newText.trim() !== "") {
                span.textContent = newText.trim();
            }
        });

        input.value = ""; 
    }
});