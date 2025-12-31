// 플러그인 스크립트

let visualSwiper = null;
var swiper = new Swiper('.swiper.visual', {
    spaceBetween: 30,
    loop: true,
    effect: 'fade',
    autoplay: {
        delay: 3000, // 3초마다 자동 슬라이드
        disableOnInteraction: false, // 사용자가 조작해도 자동재생 유지
    },
    navigation: {
        // nextEl: '.swiper-button-next',
        // prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});
var swiper = new Swiper('.swiper.project', {
    grabCursor: true,
    loop: true,
    effect: 'creative',
    creativeEffect: {
        prev: {
            shadow: true,
            translate: [0, 0, -400],
        },
        next: {
            translate: ['100%', 0, 0],
        },
    },
});
var swiper = new Swiper('.swiper.container', {
    slidesPerView: 3,
    spaceBetween: 25,
    centeredSlides: true,
    loop: true,
    // autoplay: {
    // delay: 3000,
    // disableOnInteraction: false,
    // }
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});
var swiper = new Swiper('.swiper.news', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});
