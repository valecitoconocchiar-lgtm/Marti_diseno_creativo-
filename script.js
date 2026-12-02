const categories = [
  { id: "velitas", title: "Velitas", icon: "✧", description: "Un detalle cálido para regalar y decorar." },
  { id: "tarjetas", title: "Tarjetas de Navidad", icon: "✉", description: "Palabras bonitas para acompañar tus regalos." },
  { id: "esferas", title: "Esferas de Navidad", icon: "❋", description: "Un toque personal para tu árbol." },
];

const grid = document.querySelector("#product-grid");
const tabs = [...document.querySelectorAll(".category-tab")];

function renderProducts(filter = "all") {
  const visible = filter === "all" ? categories : categories.filter((category) => category.id === filter);
  grid.innerHTML = visible.map((category) => `
    <article class="empty-product">
      <span class="product-icon" aria-hidden="true">${category.icon}</span>
      <h3>${category.title}</h3>
      <p>${category.description}<br />Diseños y precios muy pronto.</p>
    </article>
  `).join("");
}

renderProducts();
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProducts(tab.dataset.category);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
  nav.classList.toggle("is-open", !expanded);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}));

const letter = document.querySelector("#letter");
const letterScene = document.querySelector("#letter-scene");
letter.addEventListener("click", () => {
  const opened = letter.classList.toggle("is-open");
  letter.setAttribute("aria-expanded", String(opened));
  letter.setAttribute("aria-label", opened ? "Cerrar carta de Mi Historia" : "Abrir carta de Mi Historia");
});

// Cierra la carta al salir de su sección hacia abajo; se puede volver a abrir tocándola.
const closeLetterWhenLeaving = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting && entry.boundingClientRect.top < 0 && letter.classList.contains("is-open")) {
    letter.classList.remove("is-open");
    letter.setAttribute("aria-expanded", "false");
    letter.setAttribute("aria-label", "Abrir carta de Mi Historia");
  }
}, { threshold: 0.05 });
closeLetterWhenLeaving.observe(letterScene);
