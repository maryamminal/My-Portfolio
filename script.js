/* =====================================================
   EDIT THIS SECTION to update your details.
   ===================================================== */
const CONFIG = {
  email: "your-email@example.com",     // TODO: use the email from your CV
  phone: "+92 000 0000000",            // TODO: use the phone number from your CV
  linkedin: "https://www.linkedin.com/in/Maryam%20Minal", // TODO: confirm your exact LinkedIn URL
  github: "https://github.com/maryam-minal"
};

/* Projects: add, remove or edit objects. Leave live/github as "" to disable a button.
   */
const PROJECTS = [
  { title: "Project title 1", description: "Short description of your project goes here.", tech: ["HTML5", "CSS3", "JavaScript"], live: "", github: "" },
  { title: "Project title 2", description: "Short description of your project goes here.", tech: ["HTML5", "CSS3", "Bootstrap"], live: "", github: "" },
  { title: "Project title 3", description: "Short description of your project goes here.", tech: ["JavaScript", "Bootstrap"], live: "", github: "" }
];

/* Certificates: add your real ones here and delete the placeholder. */
const CERTIFICATES = [
  { course: "Course name", organization: "Issuing organization", date: "Completion date" }
];

/* ===================================================== */
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// Contact + social links
document.querySelectorAll("[data-social]").forEach(a => a.href = CONFIG[a.dataset.social]);
document.querySelectorAll("[data-contact='email']").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
document.querySelectorAll("[data-contact='phone']").forEach(a => { a.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); a.textContent = CONFIG.phone; });
document.getElementById("year").textContent = new Date().getFullYear();

// Render projects
const cover = icon => `<div class="cover"><i class="${icon}"></i></div>`;
const btn = (href, icon, text, style) => href
  ? `<a class="btn btn-sm ${style}" href="${esc(href)}" target="_blank" rel="noopener"><i class="${icon} me-1"></i>${text}</a>`
  : `<span class="btn btn-sm ${style} disabled" aria-disabled="true"><i class="${icon} me-1"></i>${text}</span>`;

document.getElementById("projectGrid").innerHTML = PROJECTS.map(p => `
  <div class="col-md-6 col-lg-4"><article class="card-x h-100 reveal">
    ${cover("fa-solid fa-code")}
    <h3 class="h5">${esc(p.title)}</h3>
    <p class="muted mb-0">${esc(p.description)}</p>
    <div class="tech">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="d-flex gap-2">${btn(p.live, "fa-solid fa-arrow-up-right-from-square", "Live Demo", "btn-navy")}${btn(p.github, "fa-brands fa-github", "GitHub", "btn-outline-navy")}</div>
  </article></div>`).join("");

// Render certificates
document.getElementById("certGrid").innerHTML = CERTIFICATES.map(c => `
  <div class="col-md-6 col-lg-4"><article class="card-x h-100 reveal">
    ${cover("fa-solid fa-award")}
    <h3 class="h5">${esc(c.course)}</h3>
    <p class="org mb-1">${esc(c.organization)}</p>
    <p class="muted mb-0">${esc(c.date)}</p>
  </article></div>`).join("");

// Navbar shadow + close mobile menu after a link is tapped
const bar = document.getElementById("topbar");
addEventListener("scroll", () => bar.classList.toggle("scrolled", scrollY > 10), { passive: true });
document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => {
  const menu = document.getElementById("nav");
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// Reveal cards on scroll
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 }) : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

// Contact form: front-end validation, then opens the visitor's email app.
// A real inbox delivery needs a backend or a service such as Formspree or EmailJS.
const form = document.getElementById("contactForm"), status = document.getElementById("formStatus");
form.addEventListener("submit", e => {
  e.preventDefault();
  status.className = ""; status.textContent = "";
  form.querySelectorAll(".form-control").forEach(f => f.classList.toggle("is-invalid", !f.checkValidity()));
  if (!form.checkValidity()) { status.className = "err"; status.textContent = "Please fix the highlighted fields."; return; }
  const v = id => document.getElementById(id).value.trim();
  const body = `${v("message")}\n\nFrom: ${v("name")} (${v("email")})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(body)}`;
  status.className = "ok"; status.textContent = "Opening your email app…";
  form.reset();
});
