const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  const closeMenu = (returnFocus = false) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    navLinks.classList.remove("is-open");
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      !navLinks.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

const sizeRange = document.querySelector("#size-range");
const timeRange = document.querySelector("#time-range");

if (sizeRange && timeRange) {
  const sizeOutput = document.querySelector("#size-output");
  const timeOutput = document.querySelector("#time-output");
  const priceOutput = document.querySelector("#price-output");
  const sizeNames = { 1: "Pequeña", 2: "Mediana", 3: "Grande" };
  const materialCosts = { 1: 2, 2: 4, 3: 8 };

  function updateEstimate() {
    const size = Number(sizeRange.value);
    const hours = Number(timeRange.value);
    const price = hours * 2 + materialCosts[size];
    sizeOutput.textContent = sizeNames[size];
    timeOutput.textContent = `${hours} ${hours === 1 ? "hora" : "horas"}`;
    priceOutput.textContent = `${price} €`;
  }

  sizeRange.addEventListener("input", updateEstimate);
  timeRange.addEventListener("input", updateEstimate);
  updateEstimate();
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = `Contacto web: ${formData.get("topic")}`;
    const body = [
      `Nombre: ${formData.get("name")}`,
      `Correo: ${formData.get("email")}`,
      `Motivo: ${formData.get("topic")}`,
      "",
      "Mensaje:",
      formData.get("message"),
    ].join("\n");
    const mailto = `mailto:h.molina@ufv.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    document.querySelector("#form-status").textContent =
      "Si no se abre tu aplicación de correo, escribe a h.molina@ufv.es.";
    window.location.href = mailto;
  });
}
