const textarea = document.getElementById("note");
const fileInput = document.getElementById("fileInput");

// Load saved note from localStorage
textarea.value = localStorage.getItem("myNote") || "";

// Auto-save when typing
textarea.addEventListener("input", () => {
    localStorage.setItem("myNote", textarea.value);
});

// Manual save
function saveNote() {
    localStorage.setItem("myNote", textarea.value);
    alert("Note saved!");
}

// Export note as .txt file
function exportNote() {
    const blob = new Blob([textarea.value], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "note.txt";
    link.click();
}

// Import note from .txt file
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        textarea.value = e.target.result;
        localStorage.setItem("myNote", textarea.value);
    };
    reader.readAsText(file);
});

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
