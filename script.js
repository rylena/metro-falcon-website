const tabs = document.querySelectorAll(".tab[data-category]");
const cards = document.querySelectorAll(".menu-card");
const statusText = document.querySelector("[data-order-status]");
const clearButton = document.querySelector("[data-clear-order]");
const addButtons = document.querySelectorAll("[data-add-item]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");

const order = new Map();

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.category;

    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    cards.forEach((card) => {
      const shouldShow = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.dataset.addItem;
    order.set(item, (order.get(item) || 0) + 1);
    renderOrder();
  });
});

clearButton.addEventListener("click", () => {
  order.clear();
  renderOrder();
});

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("is-open");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
  });
});

function renderOrder() {
  if (order.size === 0) {
    statusText.textContent = "Tap menu items to start a quick call order.";
    return;
  }

  const items = Array.from(order.entries()).map(([name, quantity]) => `${quantity}x ${name}`);
  statusText.textContent = `Ready to call: ${items.join(", ")}.`;
}
