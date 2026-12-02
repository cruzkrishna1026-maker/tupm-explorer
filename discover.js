const CATS = { all: "All", academic: "Academic", admin: "Admin & Research", student: "Student Life" };

// [name, category, icon, about, inside[]]
const places = [
 ["College of Science (COS)","academic","🔬","Formally established in 1979 (originally as the College of Arts and Sciences), the hub for applied sciences, mathematics and computing.",["Chemistry labs","Physics labs","Biology labs","Computer labs","Lecture classrooms","Department offices"]],
 ["College of Liberal Arts (CLA)","academic","📚","Split from the former College of Applied Arts and Sciences to focus on humanities, social sciences and management.",["Lecture rooms","Language & communication classrooms","Management & entrepreneurship offices","Faculty lounges"]],
 ["College of Industrial Education (CIE)","academic","🎓","Tracing its roots to 1929, it pioneered the country's first four-year BS in Industrial Education in 1951 and leads teacher training and technical-vocational pedagogy.",["Specialized education classrooms","Micro-teaching rooms","Home economics & industrial arts facilities","Department offices"]],
 ["College of Architecture and Fine Arts (CAFA)","academic","🎨","Evolving from drawing courses taught since 1907, and renowned for architecture board topnotchers and national art winners. The creative center of the campus.",["Architectural drafting studios","Painting & sculpture workshops","Exhibit halls","Design faculty rooms"]],
 ["College of Industrial Technology (CIT)","academic","🛠️","The largest and oldest technical core of the university, with roots in the Technical Department of the Philippine School of Arts and Trades in 1937.",["Heavy-equipment workshops","Automotive lab","Electrical lab","Electronics lab","Mechanical lab","Civil lab","Food & Apparel Technology lab"]],
 ["CIT Old Building","academic","🏚️","Part of the historic 36,000-square-meter Ermita campus complex that TUP has occupied since 1916.",["Traditional shop floors","Industrial technology classrooms","Fabrication areas","Tool rooms"]],
 ["Graphic Arts Institute of the Philippines (GAIP)","academic","🖨️","A dedicated center for the long-standing Graphic Arts and Printing Technology specialization, bridging print craft with modern visual production.",["Offset & digital printing presses","Prepress & layout labs","Binding equipment","Visual production classrooms"]],
 ["Engineering and Science Education Program (ESEP)","academic","🧪","Designed to strengthen advanced science and engineering instruction on the main campus.",["Science & engineering lecture rooms","Laboratory spaces","Academic coordination offices"]],
 ["Center for Academic Programs","academic","🧭","Supports cross-college curricular initiatives, continuing education and specialized instructional tracks.",["Program coordination offices","Seminar & briefing rooms","Student academic support desks"]],
 ["Power Plant Engineering Technology (PPET)","academic","⚡","A specialized technical unit focused on energy generation and plant operations.",["Boiler & engine trainers","Thermodynamics & power systems equipment","Technical simulation rooms"]],
 ["College of Engineering (COE)","academic","⚙️","The flagship engineering college offering Civil, Electrical, Electronics and Mechanical Engineering, training future licensed engineers.",["Hydraulics lab","Soil mechanics lab","Circuits lab","Communications lab","CAD lab","Lecture rooms","Department offices"]],
 ["University Information Technology Center (UITC)","academic","💻","The digital backbone of TUP Manila, managing IT infrastructure, online portals and campus network connectivity.",["Network & telephone units","Web & app development teams","MIS offices","Computer maintenance workshops"]],
 ["Integrated Research and Training Center (IRTC)","admin","🏢","A five-storey research and extension landmark established in 1982 through technical cooperation with JICA.",["Material testing labs","Energy engineering","Automation","Communications","Multimedia technology","Manufacturing engineering"]],
 ["Administration Building","admin","🏛️","The governance nerve center of the TUP System. Manila is the nucleus of all four principal campuses and extension sites.",["Office of the University President","Vice Presidents","University Registrar","Admissions","Cashier & Accounting","HR","Medical & Dental Clinic"]],
 ["Ripalda Hall","admin","🤝","A dedicated institutional hall supporting university relations and formal gatherings.",["Alumni affairs offices","Meeting & function rooms","Administrative support spaces"]],
 ["University Library","admin","📖","The main academic resource center for undergraduate, graduate and faculty researchers across all six colleges.",["Circulation & Filipiniana collections","Engineering & technical reference archives","E-library computer terminals","Reading halls"]],
 ["Auxiliary and Maintenance","admin","🔧","Keeps the 3.6-hectare Ermita campus safe, clean and fully operational.",["Physical plant engineering offices","Electrical, plumbing & carpentry shops","Utility staging areas"]],
 ["NSTP/ROTC and Ground Stage","student","🎖️","The central assembly point for civic welfare training, military science drills and outdoor campus ceremonies.",["Elevated open-air stage","NSTP/ROTC command & records office","Parade & formation grounds"]],
 ["Open Field Court","student","🏃","The green heart of the campus and primary open-air venue for athletics, recreation and university-wide festivals.",["Track & field zones","Outdoor basketball & volleyball courts","Open grounds for PE classes"]],
 ["Covered Court","student","🏀","An all-weather multi-purpose gymnasium used year-round, rain or shine, for major campus events and sports.",["Indoor basketball & volleyball courts","Spectator bleachers","Staging space for orientations & intramurals"]],
 ["Ecumenical Chapel","student","🕊️","An inclusive, non-denominational sanctuary open to students, faculty and staff of all faiths.",["Quiet prayer pews","Altar space","Worship services & spiritual counseling"]],
 ["Study Shed","student","🪑","Along the main campus walkway near the academic quads, a popular open-air hangout between classes.",["Shaded benches & tables","Group study spots","Project prep & casual breaks"]],
 ["TUP Comfort Room","student","🚻","Centrally located near the main quadrangle, offering convenient restroom access across campus.",["Separate student & visitor washrooms","Handwashing stations"]],
 ["Commercial Stall","student","🍜","Near the San Marcelino Street side of campus for quick student access to everyday conveniences.",["Food kiosks","Snack & beverage vendors","Photocopying & printing services"]],
 ["TUP Coop","student","🛍️","The university's multi-purpose cooperative store for daily academic and personal essentials.",["School & drafting supplies","PE uniforms","ID lanyards","Snacks","Affordable everyday items"]]
].map(([name, cat, icon, about, inside], i) => ({ name, cat, icon, about, inside, n: String(i + 1).padStart(2, "0") }));

const history = [
  ["1907", "Drawing courses begin at the institution, the roots of CAFA."],
  ["1916", "TUP starts occupying the 36,000 sq. m. Ermita campus complex."],
  ["1929", "The beginnings of what becomes the College of Industrial Education."],
  ["1937", "CIT traces its lineage to the Technical Department of the Philippine School of Arts and Trades."],
  ["1951", "The Philippines' first four-year BS in Industrial Education is offered."],
  ["1979", "TUP becomes a university and the College of Science is formally established."],
  ["1982", "IRTC opens through technical cooperation with JICA."]
];

const $ = id => document.getElementById(id);
const grid = $("grid"), modal = $("modal");
let cat = "all", lastFocus = null;

// timeline
$("timeline").innerHTML = history.map(([y, t]) => `<div class="milestone"><b>${y}</b><p>${t}</p></div>`).join("");

// chips
$("chips").innerHTML = Object.entries(CATS).map(([k, v]) => `<button class="chip${k === "all" ? " on" : ""}" data-k="${k}" type="button">${v}</button>`).join("");
$("chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  cat = b.dataset.k;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
  render();
});
$("q").addEventListener("input", render);

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });

function render() {
  const q = $("q").value.trim().toLowerCase();
  const list = places.filter(p => (cat === "all" || p.cat === cat) &&
    (!q || (p.name + " " + p.about + " " + p.inside.join(" ")).toLowerCase().includes(q)));
  $("count").textContent = `${list.length} place${list.length === 1 ? "" : "s"} found`;
  grid.innerHTML = list.length ? "" : `<p class="empty">Nothing matches that. Try another word 🔎</p>`;
  list.forEach((p, i) => {
    const c = document.createElement("button");
    c.type = "button"; c.className = "card"; c.dataset.cat = p.cat; c.dataset.n = p.n;
    c.style.transitionDelay = `${Math.min(i, 8) * 50}ms`;
    c.innerHTML = `<div class="ico">${p.icon}</div><span class="cat">${CATS[p.cat]}</span><h3>${p.name}</h3><p>${p.about}</p><span class="more">See what’s inside →</span>`;
    c.addEventListener("click", () => openModal(p));
    grid.appendChild(c);
    io.observe(c);
  });
}

function openModal(p) {
  lastFocus = document.activeElement;
  $("m-icon").textContent = p.icon;
  $("m-badge").textContent = CATS[p.cat];
  $("m-title").textContent = p.name;
  $("m-about").textContent = p.about;
  $("m-inside").innerHTML = p.inside.map(i => `<span>${i}</span>`).join("");
  modal.hidden = false;
  $("modal-close").focus();
}
function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
$("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
$("surprise").addEventListener("click", () => openModal(places[Math.floor(Math.random() * places.length)]));

// count-up stats
document.querySelectorAll("[data-count]").forEach(el => {
  const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, plain = el.dataset.plain;
  const t0 = performance.now();
  (function tick(t) {
    const k = Math.min((t - t0) / 1200, 1), v = end * (1 - Math.pow(1 - k, 3));
    el.textContent = plain ? Math.round(v) : v.toFixed(dec);
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
});

render();
