new Swiper(".monthlycoffee-swiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    769: { slidesPerView: 2 },
    1025: { slidesPerView: 3 },
  },
});
