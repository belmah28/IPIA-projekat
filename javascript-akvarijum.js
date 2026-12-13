// ====== Prikupi sve DOM elemente ======

const colorPicker = document.getElementById("colorPicker");
const voda = document.getElementById("voda");
const ctx = voda.getContext("2d");
let bojaVode = "#4fb3e8";

const addRibaBtn = document.getElementById("addRibaBtn");
const ribaModal = document.getElementById("ribaModal");
const modalCancel = document.getElementById("modalCancel");

// ====== Canvas preko cijele stranice ======
function podesiVelicinu() {
  voda.width = window.innerWidth;
  voda.height = window.innerHeight;
}
window.addEventListener("resize", podesiVelicinu);
podesiVelicinu();

// ====== Boja vode ======
voda.style.backgroundColor = bojaVode;

colorPicker.addEventListener("input", () => {
  bojaVode = colorPicker.value;
  voda.style.backgroundColor = bojaVode;
});

// ====== Pop-up za ribe ======
addRibaBtn.addEventListener("click", () => {
  ribaModal.style.display = "block";
});

modalCancel.addEventListener("click", () => {
  ribaModal.style.display = "none";
});

document.querySelectorAll(".riba-opcija").forEach(dugme => {
  dugme.addEventListener("click", () => {
    const riba = createRiba(dugme.dataset.simbol);
    document.body.appendChild(riba);
    ribaModal.style.display = "none";
  });
});

// ====== Vučenje ======
let draggedElement = null;
let pomakX = 0;
let pomakY = 0;

function napraviElement(simbol, klasa) {
  const el = document.createElement("div");
  el.classList.add(klasa);
  el.textContent = simbol;
  el.draggable = true;

  el.style.left = Math.random() * (window.innerWidth - 100) + "px";
  el.style.top = 150 + Math.random() * (window.innerHeight - 300) + "px";

  el.addEventListener("dragstart", (e) => {
    draggedElement = el;
    const r = el.getBoundingClientRect();
    pomakX = e.clientX - r.left;
    pomakY = e.clientY - r.top;
    el.classList.add("dragging");
  });

  el.addEventListener("dragend", () => {
    el.classList.remove("dragging");
    draggedElement = null;
  });

  el.addEventListener("dblclick", () => {
    el.remove();
  });

  return el;
}

function createRiba(simbol) {
  return napraviElement(simbol, "riba");
}

// ====== Spuštanje ======
document.addEventListener("dragover", (e) => {
  e.preventDefault();
});

document.addEventListener("drop", (e) => {
  e.preventDefault();
  if (draggedElement) {
    draggedElement.style.left = (e.clientX - pomakX) + "px";
    draggedElement.style.top = (e.clientY - pomakY) + "px";
  }
});

// ====== Snimanje PDF ======
const exportPdfBtn = document.getElementById("exportPdfBtn");

exportPdfBtn.addEventListener("click", () => {
  window.print();
});