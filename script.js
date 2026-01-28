const wins = document.querySelectorAll(".win");
const dropZone = document.getElementById("dropZone");
const sidePanel = document.querySelector(".sidePanel");

let draggedItem = null;

// Setup draggable items
wins.forEach(win => {
    // Drag start
    win.addEventListener("dragstart", () => {
        draggedItem = win;
        win.classList.add("dragging");

        setTimeout(() => {
            win.style.display = "none";
        }, 0);
    });

    // Drag end
    win.addEventListener("dragend", () => {
        win.classList.remove("dragging");
        win.style.display = "block";
        draggedItem = null;
    });

    // Click to move BACK to sidebar if in main
    win.addEventListener("click", () => {
        if (win.parentElement === dropZone) {
            sidePanel.appendChild(win);
        }
    });
});

// Allow drop into main
dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", () => {
    dropZone.classList.remove("drag-over");

    if (draggedItem) {
        dropZone.appendChild(draggedItem);
    }
});
