fetch("checklist.json")
    .then(response => response.json())
    .then(data => {
        const checklist = document.getElementById("checklist");
        data.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            checklist.appendChild(li);
        });
    });