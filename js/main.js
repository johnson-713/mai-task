// Tab switching functionality
document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".tab-card");

  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      tabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Hero Carousel functionality
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const nextSlidePreview = document.getElementById("nextSlidePreview");
  const bannerImages = [
    "assets/images/banners/banner-1.png",
    "assets/images/banners/banner-2.png",
    "assets/images/banners/banner-3.png",
    "assets/images/banners/banner-4.png",
  ];
  let currentSlide = 0;
  let carouselInterval;

  function updateNextSlidePreview() {
    const nextIndex = (currentSlide + 1) % slides.length;
    nextSlidePreview.style.backgroundImage = `url('${bannerImages[nextIndex]}')`;
  }

  function showSlide(index) {
    // Remove active class from all slides and dots
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    // Add active class to current slide and dot
    slides[index].classList.add("active");
    dots[index].classList.add("active");

    // Update next slide preview
    updateNextSlidePreview();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  }

  function stopCarousel() {
    clearInterval(carouselInterval);
  }

  // Initialize carousel
  showSlide(0);
  startCarousel();

  // Next slide preview click handler
  if (nextSlidePreview) {
    nextSlidePreview.addEventListener("click", () => {
      nextSlide();
      stopCarousel();
      startCarousel(); // Restart auto-play
    });
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(currentSlide);
      stopCarousel();
      startCarousel(); // Restart auto-play
    });
  });

  // Pause on hover, resume on mouse leave
  const heroCarousel = document.querySelector(".hero-carousel");
  if (heroCarousel) {
    heroCarousel.addEventListener("mouseenter", stopCarousel);
    heroCarousel.addEventListener("mouseleave", startCarousel);
  }

  // Traders Carousel functionality
  const tradersCarousel = document.getElementById("tradersCarousel");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (tradersCarousel && prevBtn && nextBtn) {
    let currentIndex = 0;
    const cardWidth = 280 + 24; // card width + gap
    const cardsToShow = 5;
    const totalCards = tradersCarousel.children.length;
    const maxIndex = Math.max(0, totalCards - cardsToShow);

    function updateCarousel() {
      const translateX = -currentIndex * cardWidth;
      tradersCarousel.style.transform = `translateX(${translateX}px)`;

      // Update button states
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;
    }

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });

    // Initialize
    updateCarousel();
  }
});

