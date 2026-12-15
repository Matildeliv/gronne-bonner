// ===== Pop op til burgermenu i responsiv mobil størrelse ===== //
// Finder burgermenuen og navigationen
const burgermenu = document.querySelector(".burgermenu");
const menu = document.querySelector(".menu");

// Åbner og lukker menuen ved klik
burgermenu.addEventListener("click", function () {
  menu.classList.toggle("active");

  // Opdaterer menuens tilstand for skærmlæsere
  burgermenu.setAttribute("aria-expanded", menu.classList.contains("active"));
});
