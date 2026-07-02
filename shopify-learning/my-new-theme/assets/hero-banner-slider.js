document.addEventListener('DOMContentLoaded', () => {
  let startX = 0;
  let endX = 0;
  let autoplayInterval;
  const sliderContainer = document.querySelector('.hero-slider');
  const slider = document.querySelector('.hero-slider-wrapper');
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');

  const autoplay = sliderContainer.dataset.autoplay === 'true';
  const speed = parseInt(sliderContainer.dataset.speed) * 1000;

  if (!slider) return;
  let currentIndex = 0;

  document.querySelector('.hero-next')?.addEventListener('click', () => {

      currentIndex++;

      if (currentIndex >= slides.length) {
        currentIndex = 0;
      }

      slider.style.transform =
        `translateX(-${currentIndex * 100}%)`;
      goToSlide(currentIndex);
      
    });

  document.querySelector('.hero-prev')?.addEventListener('click', () => {

      currentIndex--;

      if (currentIndex < 0) {
        currentIndex = slides.length - 1;
      }

      slider.style.transform = `translateX(-${currentIndex * 100}%)`;

    });

    
    if (autoplay) {
        startAutoplay();
    }


    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            currentIndex = parseInt(dot.dataset.index);
            goToSlide(currentIndex);
        });
    });

    slider.addEventListener('touchstart', (event) => {
        startX = event.touches[0].clientX;
    });

    slider.addEventListener('touchend', (event) => {
        endX = event.changedTouches[0].clientX;
        handleSwipe();
    });

    sliderContainer.addEventListener('mouseenter', () => {
        stopAutoplay();
    });

    sliderContainer.addEventListener('mouseleave', () => {
        if (autoplay) {
            startAutoplay();
        }
    });

    function goToSlide(index) {
        slider.style.transform = `translateX(-${index * 100}%)`;
        updateDots();
    }

    function updateDots() {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function handleSwipe() {
        if (startX - endX > 50) {
            currentIndex++;

            if (currentIndex >= slides.length) {
                currentIndex = 0;
            }
            goToSlide(currentIndex);
        }

        if (endX - startX > 50) {
            currentIndex--;

            if (currentIndex < 0) {
                currentIndex = slides.length - 1;
            }
            goToSlide(currentIndex);
        }
    }

    function startAutoplay() {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(() => {
            currentIndex++;
            if (currentIndex >= slides.length) {
            currentIndex = 0;
            }
            goToSlide(currentIndex);
        }, speed);
    }
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
});

