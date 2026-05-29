// swiper js
const productSwiper = new Swiper(".productSwiper", {

    loop: true,
    speed: 1000,
    spaceBetween: 30,

    navigation: {
        nextEl: ".product-next",
        prevEl: ".product-prev",
    },

    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },

    breakpoints: {

        0: {
            slidesPerView: 1,
        },

        576: {
            slidesPerView: 2,
        },

        768: {
            slidesPerView: 3,
        },

        992: {
            slidesPerView: 4,
        }

    }

});