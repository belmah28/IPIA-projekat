
const socialLinks = [
  { name: "Moodle", url: "http://ipi-nastava.ba/moodle/login/index.php" },
  { name: "Facebook", url: "https://www.facebook.com/ipiakademija/" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UCK0FwOGEVWpRoYuXt038edw" },
  { name: "Instagram", url: "https://www.instagram.com/ipi_akademija/" }
];

const usefulLinks = [
  { name: "Agencija za razvoj visokog obrazovanja i osiguranje kvaliteta", url: "http://hea.gov.ba" },
  { name: "European Higher Education Area and Bologna Process", url: "http://www.ehea.info/" },
  { name: "Centar za informiranje i priznavanje dokumenata", url: "http://www.cip.gov.ba/" }
];

const news = [
  { title: "Obavijest o odbrani završnog rada", text: "Kapetanović Dženita, 02.12.2026. u 09:00 sati.", date: "24.11.2026", image: "images/novost-1.png" },
  { title: "Obavijest o odbrani završnog rada", text: "Đedović Medina, 23.11.2026. u 15:30 sati.", date: "16.11.2026", image: "images/novost-2.png" },
  { title: "Obavijest o odbrani završnog rada", text: "Klopić Ena, 19.11.2026. u 15:30 sati.", date: "12.11.2026", image: "images/novost-3.png" },
  { title: "Obavijest o odbrani završnog rada", text: "Jurišić Mia, 18.11.2026. u 16:15 sati.", date: "11.11.2026", image: "images/novost-4.png" }
];

const partners = [
  "images/partner-1.jpg", "images/partner-2.jpg", "images/partner-3.jpg",
  "images/partner-4.jpg", "images/partner-5.jpg", "images/partner-6.jpg",
  "images/partner-7.jpg"
];

const documents = [
  { title: "Apsolventsko-imatrikulanski rok - oktobar 2026", url: "https://ipi-akademija.ba/file/apsolventsko-imatrikulanski-rok-okt-26/411" },
  { title: "Plan realizacije nastave, ak. 2026/27. godina", url: "https://ipi-akademija.ba/file/plan-realizacije-nastave-ak-2026-27/406" },
  { title: "Raspored 2026 2027 zimski semestar", url: "https://ipi-akademija.ba/file/raspored-2026-2027-zimski-semestar-zadnji/405" },
  { title: "Kalendar organizacije nastave i ispita ak. 2026./2027.", url: "https://ipi-akademija.ba/file/kalendar-nastave-2026-2027/401" },
  { title: "Odluka o izbornim predmetima u ak. 2026/27.", url: "https://ipi-akademija.ba/file/odluka-222-2026-o-izbornim-predmetima-u-ak-2026-27/242" }
];

const calendarPeriods = [
  { name: "Nastava", color: "#bcd0f7", start: 20261001, end: 20270113 },
  { name: "Završni ispiti", color: "#fcd5a5", start: 20270118, end: 20270130 },
  { name: "Popravni ispiti", color: "#f5b7b1", start: 20270201, end: 20270213 },
  { name: "Aprilski rok", color: "#b7e4c7", start: 20270412, end: 20270424 },
  { name: "Nastava", color: "#bcd0f7", start: 20270215, end: 20270529 },
  { name: "Završni ispiti", color: "#fcd5a5", start: 20270607, end: 20270619 },
  { name: "Popravni ispiti", color: "#f5b7b1", start: 20270621, end: 20270703 },
  { name: "Septembarski rok", color: "#b7e4c7", start: 20270823, end: 20270918 }
];

const contact = {
  address: "Kulina bana br. 2 (Skver), 75000 Tuzla",
  phone: "+387 35 258 454",
  email: "info@ipi-akademija.ba",
  hours: "08:00 - 21:00 h"
};

const people = [
  { role: "Direktor", name: "Dr. sc. Anida Zahirović Suhonjić", email: "direktor@ipi-akademija.ba" },
  { role: "Studentska služba", name: "Emina Šarić, dipl.oec.", email: "studentska@ipi-akademija.ba" },
  { role: "Biblioteka", name: "Indira Hadžić", email: "info@ipi-akademija.ba" }
];


function renderSharedParts() {
  const topbar = document.getElementById("topbar");
  if (topbar) {
    topbar.innerHTML = `<div class="container">${socialLinks.map(link =>
      `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a>`
    ).join("")}</div>`;
  }

  const header = document.getElementById("site-header");
  if (header) {
    const currentPage = location.pathname.split("/").pop() || "index.html";
    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html"><img class="logo" src="images/logo.png" alt="IPI Akademija"></a>
        
<nav class="nav">
    <a href="index.html" class="${currentPage === "index.html" ? "active" : ""}">Početna</a>

    <a href="nastava.html" class="${currentPage === "nastava.html" ? "active" : ""}">Nastava</a>

    <a href="kontakt.html" class="${currentPage === "kontakt.html" ? "active" : ""}">Kontakt</a>

    <div class="dropdown">
        <button class="dropbtn">
            Student Fun Zone 
        </button>

        <div class="dropdown-content">
    <a href="#" onclick="otvoriFunZone('visualboard/visualboard.html'); return false;">Visual Board</a>
    <a href="#" onclick="otvoriFunZone('kanbanboard/index1.html'); return false;">Kanban Board</a>
    <a href="#" onclick="otvoriFunZone('whiteboard/whiteboard.html'); return false;">Interaktivni Whiteboard</a>
    <a href="#" onclick="otvoriFunZone('akvarijum/akvarijumhtml.html'); return false;">Akvarijum</a>
    <a href="#" onclick="otvoriFunZone('bingo/bingohtml.html'); return false;">Bingo</a>
    <a href="#" onclick="otvoriFunZone('kviz/kviz.html'); return false;">Kviz</a>
</div>
    </div>
</nav>

      </div>`;
  }

  const cta = document.getElementById("cta");
  if (cta) {
    cta.innerHTML = `
      <section class="cta">
        <h2>Odluči se za kvalitet - biraj studij po mjeri poslodavca!</h2>
        <p>Trogodišnji studij (180 ECTS): Informacione tehnologije, Tržišne komunikacije,
        Savremeno poslovanje i informatički menadžment. Četverogodišnji studij (240 ECTS):
        Informatika i računarstvo.</p>
        <a href="kontakt.html" class="btn btn-white">Kontakt</a>
      </section>`;
  }

  const footer = document.getElementById("footer");
  if (footer) {
    footer.innerHTML = `<p>${contact.address}</p><p>${contact.phone} · ${contact.email}</p><p>© 2026 ipi-akademija.ba</p>`;
  }

  const partnersList = document.getElementById("partners-list");
  if (partnersList) {
    partnersList.innerHTML = partners.map(src => `<img src="${src}" alt="Partner">`).join("");
  }
}

function renderHome() {
  const useful = document.getElementById("useful-links-list");
  if (useful) {
    useful.innerHTML = usefulLinks.map(link =>
      `<p><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a></p>`
    ).join("");
  }

  const newsList = document.getElementById("news-list");
  if (newsList) {
    newsList.innerHTML = news.map(item => `
      <article class="news-card">
        <img src="${item.image}" alt="">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <small>${item.date}</small>
      </article>`).join("");
  }
}

function renderNastava() {
  const list = document.getElementById("documents-list");
  if (list) {
    list.innerHTML = documents.map(doc =>
      `<li>📄 <a href="${doc.url}" target="_blank" rel="noopener noreferrer">${doc.title}</a></li>`
    ).join("");
  }
  if (document.getElementById("calendar")) {
    createCalendar();
  }
}

function createCalendar() {
  const monthNames = ["Januar", "Februar", "Mart", "April", "Maj", "Juni", "Juli",
    "August", "Septembar", "Oktobar", "Novembar", "Decembar"];
  let year = 2026;
  let month = 10; // 10 = novembar

  function draw() {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let firstDay = new Date(year, month, 1).getDay();
    if (firstDay === 0) firstDay = 7;

    let cells = "";
    for (let i = 1; i < firstDay; i++) cells += `<span class="empty"></span>`;

    for (let day = 1; day <= daysInMonth; day++) {
      const date = year * 10000 + (month + 1) * 100 + day;
      const period = calendarPeriods.find(p => date >= p.start && date <= p.end);
      const color = period ? period.color : "#f1f1f1";
      cells += `<span style="background:${color}" title="${period ? period.name : "Nema aktivnosti"}">${day}</span>`;
    }

    document.getElementById("calendar").innerHTML = `
      <div class="calendar">
        <div class="calendar-top">
          <button class="btn" id="prev-month" type="button">‹</button>
          <strong>${monthNames[month]} ${year}</strong>
          <button class="btn" id="next-month" type="button">›</button>
        </div>
        <div class="calendar-grid">
          <b>Pon</b><b>Uto</b><b>Sri</b><b>Čet</b><b>Pet</b><b>Sub</b><b>Ned</b>
          ${cells}
        </div>
        <p class="legend">
          <span style="background:#bcd0f7">Nastava</span>
          <span style="background:#fcd5a5">Završni ispiti</span>
          <span style="background:#f5b7b1">Popravni ispiti</span>
          <span style="background:#b7e4c7">Ispitni rok</span>
        </p>
      </div>`;

    document.getElementById("prev-month").addEventListener("click", () => {
      month--;
      if (month < 0) { month = 11; year--; }
      draw();
    });
    document.getElementById("next-month").addEventListener("click", () => {
      month++;
      if (month > 11) { month = 0; year++; }
      draw();
    });
  }
  draw();
}

function renderKontakt() {
  const address = document.getElementById("contact-address");
  if (!address) return;

  document.getElementById("contact-address").textContent = contact.address;
  document.getElementById("contact-phone").textContent = contact.phone;
  document.getElementById("contact-email").textContent = contact.email;
  document.getElementById("contact-hours").textContent = contact.hours;

  document.getElementById("people-list").innerHTML = people.map(person => `
    <div class="person">
      <strong>${person.role}</strong>
      <p>${person.name}</p>
      <p><a href="mailto:${person.email}">${person.email}</a></p>
    </div>`).join("");

  const form = document.getElementById("contact-form");
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const error = document.getElementById("form-error");

    if (!email || !message) {
      error.textContent = "Unesite e-mail i poruku.";
      return;
    }

    error.textContent = "";
    form.innerHTML = '<p class="success">✅ Hvala Vam na poruci! Javit ćemo Vam se uskoro.</p>';
   
  });
}

document.addEventListener("DOMContentLoaded", function() {
  renderSharedParts();
  renderHome();
  renderNastava();
  renderKontakt();
});

function otvoriFunZone(stranica) {
    const funZone = document.getElementById("fun-zone");
    const frame = document.getElementById("fun-frame");
    const mainContent = document.getElementById("main-content");

    frame.src = stranica;
    funZone.style.display = "block";

    //sakrivanje sadrzaja pocetne str
    mainContent.querySelectorAll(":scope > *:not(#fun-zone)")
        .forEach(element => {
            element.style.display = "none";
        });

    funZone.scrollIntoView({ behavior: "smooth" });
}
