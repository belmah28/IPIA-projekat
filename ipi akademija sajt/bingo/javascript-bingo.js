const exportPdfBtn = document.getElementById("exportPdfBtn");

exportPdfBtn.addEventListener("click", () => {
    window.print();
});


const textBtn = document.getElementById("textBtn");
const rulesModal = document.getElementById("rulesModal");
const closeBtn = document.getElementById("closeBtn");


textBtn.addEventListener("click", function() {
    rulesModal.style.display = "flex";
});


closeBtn.addEventListener("click", function() {
    rulesModal.style.display = "none";
});
