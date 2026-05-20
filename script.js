// navbar blur on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.5)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.background = "transparent";
  }
});
// Animation when scroll
window.addEventListener("scroll", () => {

  const boxes = document.querySelectorAll(".about-box, .skill-box");

  boxes.forEach((box) => {

    let position = box.getBoundingClientRect().top;
    let screen = window.innerHeight / 1.2;

    if(position < screen){
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    }

  });

});
// Efek klik sederhana
const cards = document.querySelectorAll('.menu-card');

cards.forEach(card => {
  card.addEventListener('click', function () {

    this.style.transform = 'scale(0.9)';

    setTimeout(() => {
      this.style.transform = '';
    }, 150);

  });
});
const animatedItems = document.querySelectorAll(
  ".fade-up, .fade-left, .fade-right"
);

function showAnimation() {
  animatedItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showAnimation);
window.addEventListener("load", showAnimation);
// Animasi muncul copyright saat halaman dibuka
window.addEventListener("load", () => {
  document.querySelector(".copyright")
    .classList.add("show-text");
});