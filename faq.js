const faqs = [
  ["What is TUPM-Explorer?", "TUPM-Explorer is a website designed to help students and visitors navigate and explore the TUP-Manila campus."],
  ["How can I find a specific building?", "You can use the interactive campus map to locate the building you want to visit."],
  ["Is the campus map easy to use?", "Yes! Simply select a building on the map to view its name and available information."],
  ["Can visitors use TUPM-Explorer?", "Yes. The website can also help visitors familiarize themselves with the campus."],
  ["Does the website provide information about campus facilities?", "Yes. Users can explore available information about different buildings and facilities."],
  ["Is TUPM-Explorer free to use?", "Yes. Users can access the website without paying any fees."],
  ["Can I access TUPM-Explorer using my phone?", "Yes, provided that you have a compatible browser and internet connection."]
];

const list = document.getElementById("faq-list");

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .1 });

faqs.forEach(([q, a], i) => {
  const item = document.createElement("div");
  item.className = "faq-item";
  item.style.transitionDelay = `${i * 60}ms`;
  const yes = /^Yes/.test(a);
  const body = yes ? `<span class="pill">YES</span>${a.replace(/^Yes[.!,]?\s*/, "")}` : a;
  item.innerHTML = `
    <button class="faq-q" type="button" aria-expanded="false" aria-controls="a${i}">
      <span class="faq-n">${i + 1}</span>
      <span class="faq-text">${q}</span>
      <span class="faq-plus"></span>
    </button>
    <div class="faq-a" id="a${i}" role="region"><div><p>${body}</p></div></div>`;
  const btn = item.querySelector(".faq-q");
  btn.addEventListener("click", () => {
    const open = !item.classList.contains("open");
    list.querySelectorAll(".faq-item.open").forEach(o => {
      o.classList.remove("open");
      o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    item.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
  });
  list.appendChild(item);
  io.observe(item);
});

// open the first question so the page doesn't look empty
list.firstChild.querySelector(".faq-q").click();
