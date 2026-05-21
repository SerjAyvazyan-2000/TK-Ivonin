// const reviewsSwiper = new Swiper(".reviews-swiper", {
//   spaceBetween: 10,
//   slidesPerView:1,
//     autoHeight: true,
//   loop:true,
//   pagination: {
//     el: ".reviews-swiper-pagination",
//     clickable: true,
//   },

// });

const ourWorksSlider = document.querySelector(".our-works-slider");

if (ourWorksSlider) {
  new Swiper(".our-works-slider", {
    slidesPerView: 2.3,
    centeredSlides: true,
    autoHeight: true,
    spaceBetween: 4,
    loop: true,
    speed: 700,

    navigation: {
      nextEl: ".our-works-arrow-next",
      prevEl: ".our-works-arrow-prev",
    },
    pagination: {
      el: ".our-works-pagination",
      clickable: true,
    },

    breakpoints: {
         320: {
        slidesPerView: 1.2,
      },
        576: {
        slidesPerView: 1.2,
      },

      769: {
        slidesPerView: 1.6,
      },

      992: {
        slidesPerView: 2.1,
      },


      1300: {
        slidesPerView: 2.3,
        spaceBetween: 4,
      },

      1920: {
        slidesPerView: 2.3,
        spaceBetween: 4,
      },

    },
  });
}
