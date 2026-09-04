const hamburgerBtn = document.getElementById("hamburgerBtn");
const drawer = document.getElementById("drawer");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");

hamburgerBtn.addEventListener("click", () => {
  drawer.classList.add("open");
  hamburgerBtn.setAttribute("aria-expanded", "true");
});

drawerCloseBtn.addEventListener("click", () => {
  drawer.classList.remove("open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".drawer-links a").forEach((link) => {
  link.addEventListener("click", () => {
    drawer.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});
