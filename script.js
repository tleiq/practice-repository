fetch("checklist.json")
    .then(response => response.json())
    .then(data => {
        const checklist = document.getElementById("checklist");
        data.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            checklist.appendChild(li); // Add element to end of list
        });
    });

document.getElementById("checklist").addEventListener("click", function(event) {
    if (event.target.classList.contains("checked")) {
        event.target.classList.remove("checked");
        checklist.insertBefore(event.target, checklist.querySelector("#checklist li.checked")); // Move unchecked item to the top of the list
    }
    else  {
        event.target.classList.toggle("checked");
        checklist.appendChild(event.target); // Move clicked item to the end of the list
    }
});