/* ===============================
   3D Hover Effect for Project Cards
================================*/
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / 20) * -1;
    const rotateY = (x - centerX) / 20;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});


/* ===============================
   Achievements Auto Scroll
================================*/
const scrollBar = document.querySelector(".achievements-scroll");
let scrollAmount = 0;

setInterval(() => {
  if (!scrollBar) return;

  scrollAmount += 2;
  scrollBar.scrollLeft = scrollAmount;

  if (scrollAmount >= scrollBar.scrollWidth) {
    scrollAmount = 0;
  }
}, 40);


/* ===============================
   Smooth Navigation Scroll
================================*/
document.querySelectorAll("a.nav-link").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});
