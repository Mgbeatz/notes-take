const noteArea = document.getElementById("note");
const fileInput = document.getElementById("fileInput");

// Load saved note from localStorage
noteArea.innerHTML = localStorage.getItem("myNote") || "";

// Save automatically
noteArea.addEventListener("input", () => {
    localStorage.setItem("myNote", noteArea.innerHTML);
});

// Manual save
function saveNote() {
    localStorage.setItem("myNote", noteArea.innerHTML);
    alert("Note saved!");
}

// Export as plain text
function exportNote() {
    const blob = new Blob([noteArea.innerText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "note.txt";
    link.click();
}

// Import from .txt file
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        noteArea.innerText = e.target.result;
        localStorage.setItem("myNote", noteArea.innerHTML);
    };
    reader.readAsText(file);
});

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Text formatting
function format(command) {
    document.execCommand(command, false, null);
}

// Font change
function changeFont(font) {
    document.execCommand("fontName", false, font);
}

// Font size change
function changeFontSize(size) {
    document.execCommand("fontSize", false, size);
}
