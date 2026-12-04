const CONTACT_EMAIL = ""; // Añade aquí el correo corporativo para habilitar el formulario.

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const year = document.querySelector("#year");
const form = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const mainContent = document.querySelector("main");
const siteFooter = document.querySelector(".site-footer");

year.textContent = new Date().getFullYear();

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 28);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  navigation.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
  mainContent.inert = open;
  siteFooter.inert = open;
  if (open) requestAnimationFrame(() => navigation.querySelector("a")?.focus());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    mainContent.inert = false;
    siteFooter.inert = false;
    menuButton.focus();
  }
});

navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menú");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  mainContent.inert = false;
  siteFooter.inert = false;
}));

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!CONTACT_EMAIL) {
    formNote.textContent = "El formulario está listo. Para habilitar el envío, configura el correo corporativo en CONTACT_EMAIL dentro de script.js.";
    return;
  }
  const data = new FormData(form);
  const subject = `Consulta de ${data.get("name")} — ${data.get("project")}`;
  const body = [
    `Nombre: ${data.get("name")}`,
    `Empresa: ${data.get("company") || "No especificada"}`,
    `Correo: ${data.get("email")}`,
    `Proyecto: ${data.get("project")}`,
    "",
    data.get("message"),
  ].join("\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formNote.textContent = "Tu aplicación de correo se está abriendo con los detalles del mensaje.";
});



