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

// Export note with formatting as HTML
function exportNote() {
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"><title>My Note</title></head>
        <body>${noteArea.innerHTML}</body>
        </html>
    `;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "note.html";
    link.click();
}

// Import HTML file (with formatting)
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        noteArea.innerHTML = e.target.result
            .replace(/<\/?[^>]+(>|$)/g, match => match); // keep formatting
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
