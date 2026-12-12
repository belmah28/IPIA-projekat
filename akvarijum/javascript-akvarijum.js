// ====== Prikupi sve DOM elemente ======
const canvas = document.getElementById("board");

const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", () => {
  const image = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = image;
  link.download = "moj_akvarijum.png";
  link.click();
});

// snimanje akvarijuma kao PDF

const exportPdfBtn = document.getElementById("exportPdfBtn");

exportPdfBtn.addEventListener("click", () => {
    window.print();
});