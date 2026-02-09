const sidebar = document.getElementById("sidebar");
const toggleMenu = document.getElementById("toggleMenu");
const overlay = document.getElementById("overlay");

// Botão abre / fecha
toggleMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

// Clique fora fecha
overlay.addEventListener("click", () => {
  closeSidebar();
});

// Clique dentro do sidebar NÃO fecha
sidebar.addEventListener("click", (e) => {
  e.stopPropagation();
});

// DROPDOWN (corrigido)
document.querySelectorAll(".dropdown-toggle").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const submenu = item.nextElementSibling;
    submenu.classList.toggle("active");
  });
});

function closeSidebar() {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
}

//Fecha o menu pelo ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeSidebar();
  }
});
