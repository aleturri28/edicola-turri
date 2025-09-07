document.addEventListener("DOMContentLoaded", function() {
  // Burger menu
  const burgerMenu = document.getElementById('burger-menu');
  const navMenu = document.getElementById('nav-menu');
  burgerMenu.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
  });

  // Slideshow
  let slideIndex = 0;
  const slides = document.querySelectorAll('.mySlides');
  const dotsContainer = document.getElementById('dots');

  // crea i pallini
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.addEventListener("click", () => showSlides(i));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll("span");

  function showSlides(n) {
    if (n >= slides.length) slideIndex = 0;
    else if (n < 0) slideIndex = slides.length - 1;
    else slideIndex = n;

    slides.forEach((slide, i) => {
      slide.style.display = (i === slideIndex) ? "block" : "none";
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === slideIndex);
    });
  }

  window.plusSlides = function(n) {
    showSlides(slideIndex + n);
  };

  setInterval(() => plusSlides(1), 4000);
  showSlides(slideIndex);
});
