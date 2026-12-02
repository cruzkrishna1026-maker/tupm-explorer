// Edit this list: change the description, and put your own photo in /images (e.g. images/library.jpg)
const buildings = [
  { id: 1,  name: "Arts & Science Building", type: "Academic", img: "images/tup-1.jpg",
    desc: "Three floors: the library, the College of Liberal Arts and the College of Science. Pick a floor to see what's inside.",
    floors: [
      { label: "1st Floor", title: "Library", img: "images/tup-2.jpg",
        items: ["Library entrance", "Circulation desk", "Book collections", "Computer area", "Reading area", "Librarian's office"] },
      { label: "2nd Floor", title: "CLA – College of Liberal Arts", img: "images/2nd.jpg",
        items: ["Lecture rooms", "Language and communication classrooms", "Management and entrepreneurship department offices", "Faculty lounges"] },
      { label: "3rd Floor", title: "COS – College of Science", img: "images/3rd.jpg",
        items: ["Chemistry laboratories", "Physics laboratories", "Biology laboratories", "Computer laboratories", "Lecture classrooms", "Department offices"] }
    ],
    points: "58,468 395,258 430,300 420,345 210,490 148,550 58,500" },
  { id: 2,  name: "University Library", type: "Facility", img: "images/tup-2.jpg",
    desc: "Books, study areas and research resources for all students.",
    points: "385,312 432,290 474,312 474,345 430,372 386,350" },
  { id: 3,  name: "College of Industrial Education Bldg.", type: "Academic", img: "images/tup-3.jpg",
    desc: "Home of the College of Industrial Education.",
    points: "383,235 572,110 645,122 600,195 580,280 500,340 475,335 475,300 383,260" },
  { id: 4,  name: "College of Architecture & Fine Arts Bldg.", type: "Academic", img: "images/tup-4.jpg",
    desc: "Home of the College of Architecture and Fine Arts.",
    points: "572,178 640,125 692,135 730,300 598,330 588,205" },
  { id: 5,  name: "Chapel", type: "Facility", img: "images/tup-5.jpg",
    desc: "A quiet place for prayer and reflection on campus.",
    points: "508,320 548,297 582,312 550,342 510,335" },
  { id: 6,  name: "College of Industrial Technology Bldg.", type: "Academic", img: "images/tup-6.jpg",
    desc: "Home of the College of Industrial Technology.",
    points: "603,338 740,298 842,495 842,515 675,525 610,350" },
  { id: 7,  name: "Covered Court", type: "Facility", img: "images/tup-7.jpg",
    desc: "Sports, PE classes and big school events.",
    points: "447,418 490,392 522,420 578,560 552,586 518,584 450,440" },
  { id: 8,  name: "TUP Grounds", type: "Open space", img: "images/tup-8.jpg",
    desc: "The main open field for ceremonies, activities and hangouts.",
    points: "325,515 440,432 515,440 505,586 365,582" },
  { id: 9,  name: "Centennial Stage", type: "Facility", img: "images/tup-9.jpg",
    desc: "The stage used for programs and performances.",
    points: "265,552 330,500 365,580 310,602" },
  { id: 10, name: "Ripalda Hall", type: "Hall", img: "images/tup-10.jpg",
    desc: "A hall on the Ayala Blvd. side of campus.",
    points: "178,535 238,568 205,607 192,600" },
  { id: 11, name: "CAP Building", type: "Academic", img: "images/tup-11.jpg",
    desc: "Home of the College of Architecture and Planning facilities.",
    points: "198,617 235,598 322,655 290,668 235,668 200,642" },
  { id: 12, name: "College of Engineering Tower", type: "Academic", img: "images/tup-12.jpg",
    desc: "Home of the College of Engineering.",
    points: "225,665 360,662 362,752 235,742" },
  { id: 13, name: "Administration Bldg.", type: "Office", img: "images/tup-13.jpg",
    desc: "Offices of the university administration.",
    points: "330,612 540,612 540,650 385,667 330,640" },
  { id: 14, name: "IRTC Building", type: "Academic", img: "images/tup-14.jpg",
    desc: "Classrooms, workshops and training facilities.",
    points: "385,665 565,655 580,625 658,625 658,757 388,727" },
  { id: 15, name: "PPET Building", type: "Facility", img: "images/tup-15.jpg",
    desc: "The PPET building near the Tomas Pinpin Hall.",
    points: "670,718 760,722 755,762 672,758" },
  { id: 16, name: "Tomas Pinpin Hall", type: "Hall", img: "images/tup-16.jpg",
    desc: "A large hall at the San Marcelino St. side of campus.",
    points: "775,690 945,700 955,775 795,775" },
  { id: 17, name: "Tayuman Canteen", type: "Food", img: "images/tup-17.jpg",
    desc: "Meals and snacks for students and staff.",
    points: "842,572 878,575 915,678 905,688 850,625" },
  { id: 18, name: "Old Technical Arts Bldg.", type: "Academic", img: "images/tup-18.jpg",
    desc: "One of the older academic buildings on campus.",
    points: "712,592 830,572 895,690 778,692 755,672" },
  { id: 19, name: "Motorpool", type: "Facility", img: "images/tup-19.jpg",
    desc: "Vehicle storage and maintenance area.",
    points: "665,550 825,530 835,570 712,592 680,606 678,576" }
];

const svg = document.getElementById("hotspots");
const list = document.getElementById("building-list");
const modal = document.getElementById("modal");
const NS = "http://www.w3.org/2000/svg";
let lastFocus = null;

// Shown when a building photo isn't in /images yet
const placeholder = name =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='520' height='280'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='#d62839'/><stop offset='1' stop-color='#7a0f1c'/></linearGradient></defs>
      <rect width='520' height='280' fill='url(#g)'/>
      <text x='260' y='150' fill='white' font-family='Arial' font-size='22' text-anchor='middle'>${name.replace(/&/g, "&amp;")}</text>
    </svg>`);

buildings.forEach(b => {
  const poly = document.createElementNS(NS, "polygon");
  poly.setAttribute("points", b.points);
  poly.setAttribute("tabindex", "0");
  poly.setAttribute("role", "button");
  poly.setAttribute("aria-label", b.name);
  poly.dataset.id = b.id;
  poly.addEventListener("click", () => openModal(b));
  poly.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(b); } });
  poly.addEventListener("mouseenter", () => highlight(b.id, true));
  poly.addEventListener("mouseleave", () => highlight(b.id, false));
  svg.appendChild(poly);

  const li = document.createElement("li");
  li.innerHTML = `<button type="button" data-id="${b.id}"><span class="num">${b.id}</span><span>${b.name}</span></button>`;
  const btn = li.firstChild;
  btn.addEventListener("click", () => openModal(b));
  btn.addEventListener("mouseenter", () => highlight(b.id, true));
  btn.addEventListener("mouseleave", () => highlight(b.id, false));
  list.appendChild(li);
});

function highlight(id, on) {
  svg.querySelector(`[data-id="${id}"]`).classList.toggle("active", on);
  list.querySelector(`[data-id="${id}"]`).classList.toggle("active", on);
}

function showImage(src, name) {
  const img = document.getElementById("modal-img");
  img.onerror = () => { img.onerror = null; img.src = placeholder(name); };
  img.src = src;
  img.alt = name;
}

function openModal(b) {
  if (modal.hidden) lastFocus = document.activeElement;
  showImage(b.img, b.name);
  document.getElementById("modal-title").textContent = b.name;
  document.getElementById("modal-desc").textContent = b.desc;
  document.getElementById("modal-badge").textContent = b.type;

  const floors = document.getElementById("modal-floors");
  floors.innerHTML = "";
  (b.floors || []).forEach(f => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerHTML = `<strong>${f.label}</strong><span>${f.title}</span>`;
    btn.addEventListener("click", () => openFloor(b, f));
    floors.appendChild(btn);
  });
  floors.hidden = !(b.floors && b.floors.length);

  document.getElementById("modal-desc").hidden = false;
  document.getElementById("modal-items").hidden = true;
  document.getElementById("modal-back").hidden = true;
  modal.hidden = false;
  document.getElementById("modal-close").focus();
}

function openFloor(b, f) {
  showImage(f.img, `${b.name} – ${f.label}`);
  document.getElementById("modal-badge").textContent = f.label;
  document.getElementById("modal-title").textContent = f.title;
  document.getElementById("modal-desc").hidden = true;
  document.getElementById("modal-floors").hidden = true;

  const items = document.getElementById("modal-items");
  items.innerHTML = f.items.map(i => `<li>${i}</li>`).join("");
  items.hidden = false;

  const back = document.getElementById("modal-back");
  back.hidden = false;
  back.onclick = () => openModal(b);
  back.focus();
}

function closeModal() {
  modal.hidden = true;
  if (lastFocus) lastFocus.focus();
}

document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

document.getElementById("search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  list.querySelectorAll("li").forEach((li, i) => {
    li.hidden = !buildings[i].name.toLowerCase().includes(q);
  });
});
