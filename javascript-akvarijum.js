
const colorPicker = document.getElementById("colorPicker");
const voda = document.getElementById("voda");
const ctx = voda.getContext("2d");
let bojaVode = "#4fb3e8";

const addRibaBtn = document.getElementById("addRibaBtn");
const ribaModal = document.getElementById("ribaModal");
const modalRibaCancel = document.getElementById("modalRibaCancel");

const adddekorBtn = document.getElementById("adddekorBtn");
const dekoracijaModal = document.getElementById("dekoracijaModal");
const modalDekorCancel = document.getElementById("modalDekorCancel");

//canvas/voda preko cijele stranice 
function podesiVelicinu() {
  voda.width = window.innerWidth;
  voda.height = window.innerHeight;
}
window.addEventListener("resize", podesiVelicinu);
podesiVelicinu();

//boja vode
voda.style.backgroundColor = bojaVode;

colorPicker.addEventListener("input", () => {
  bojaVode = colorPicker.value;
  voda.style.backgroundColor = bojaVode;
});

// popup za ribe
addRibaBtn.addEventListener("click", () => {
  ribaModal.style.display = "block";
});

modalRibaCancel.addEventListener("click", () => {
  ribaModal.style.display = "none";
});

document.querySelectorAll(".riba-opcija").forEach(dugme => {
  dugme.addEventListener("click", () => {
    const riba = createRiba(dugme.dataset.simbol);
    document.body.appendChild(riba);
    ribaModal.style.display = "none";
  });
});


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
function createDekoracija(simbol) {
    if (simbol === "Pijesak") {
        const pijesak = document.createElement("div");
        pijesak.classList.add("pijesak");
        pijesak.id = "pijesak";
        return pijesak;}
{
  return napraviElement(simbol, "dekoracija");
}
}

//spuštanje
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

// popup za dekoraciju
adddekorBtn.addEventListener("click", () => {
  dekoracijaModal.style.display = "block";
});

modalDekorCancel.addEventListener("click", () => {
  dekoracijaModal.style.display = "none";
});

document.querySelectorAll(".dekoracija-opcija").forEach(dugme => {
  dugme.addEventListener("click", () => {
    const dekoracija = createDekoracija(dugme.dataset.simbol);
    document.body.appendChild(dekoracija);
    dekoracijaModal.style.display = "none";
  });
});


// ocisti akvarijum 
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  if (confirm("Da li ste sigurni da zelite ocistiti akvarijum?")) {
    document.querySelectorAll(".riba, .dekoracija, .pijesak").forEach(element => {
            element.remove();
    });
  }
});

const PNGBtn = document.getElementById("PNGBtn");
PNGBtn.addEventListener("click", () => {
  const image = voda.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = image;
  link.download = "moj_akvarijum.png";
  link.click();
});


//snimanje kao PDF
const exportPdfBtn = document.getElementById("exportPdfBtn");

exportPdfBtn.addEventListener("click", () => {
  window.print();
});