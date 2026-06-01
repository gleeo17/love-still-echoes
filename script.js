const activateTab = (button) => {
  const shell = button.closest(".tabs-shell");
  if (!shell) return;

  const panelId = button.getAttribute("aria-controls");
  const tabButtons = shell.querySelectorAll(".tab-button");
  const tabPanels = shell.querySelectorAll(".tab-panel");

  tabButtons.forEach((item) => {
    const isSelected = item === button;
    item.classList.toggle("active", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
  });

  tabPanels.forEach((panel) => {
    const isSelected = panel.id === panelId;
    panel.classList.toggle("active", isSelected);
    panel.hidden = !isSelected;
  });
};

const highlightDemoFromHash = () => {
  const target = document.querySelector(window.location.hash);
  if (!target || !target.classList.contains("demo-card")) return;

  document.querySelectorAll(".demo-card").forEach((card) => {
    card.classList.toggle("highlight", card === target);
  });
};

document.querySelectorAll(".tabs-shell").forEach((shell) => {
  shell.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => activateTab(button));
  });
});

document.querySelectorAll(".demo-jump").forEach((link) => {
  link.addEventListener("click", () => {
    window.setTimeout(highlightDemoFromHash, 50);
  });
});

window.addEventListener("hashchange", highlightDemoFromHash);
highlightDemoFromHash();
