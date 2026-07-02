document.addEventListener('DOMContentLoaded', () => {

  const slider =
    document.querySelector('.hero-slider-v2');

  if (!slider) return;

  const autoplayEnabled =
    slider.dataset.autoplay === 'true';

  const speed =
    parseInt(slider.dataset.speed) * 1000;

  new Swiper('.hero-swiper', {

    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },

    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },

    autoplay: autoplayEnabled
      ? {
          delay: speed,
          pauseOnMouseEnter: true,
          disableOnInteraction: false
        }
      : false

  });

});