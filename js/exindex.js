// exindex.js에 추가할 Swiper 초기화 코드

// 기존 메인 배너 Swiper (이미 있는 코드 유지)
const mainSwiper = new Swiper('.mySwiper', {
  autoplay: {
      delay: 4000,
      disableOnInteraction: false,
  },
  pagination: {
      el: '.swiper-pagination',
      clickable: true,
  },
  loop: true,
  effect: 'fade',
  fadeEffect: {
      crossFade: true
  },
  speed: 800,
});

// 베스트 셀러 상품 Swiper
const bestSellerSwiper = new Swiper('#bestSellerSwiper', {
  slidesPerView: 2,
  spaceBetween: 20,
  centeredSlides: false,
  loop: true,  // ← 무한 루프 추가
  navigation: {
      nextEl: '#bestSellerSwiper .swiper-button-next',
      prevEl: '#bestSellerSwiper .swiper-button-prev',
  },
  breakpoints: {
      480: {
          slidesPerView: 2,
          spaceBetween: 20,
      },
      768: {
          slidesPerView: 3,
          spaceBetween: 24,
      },
      1024: {
          slidesPerView: 4,
          spaceBetween: 30,
      }
  },
  // 마우스 휠로 슬라이드 가능
  mousewheel: {
      forceToAxis: true,
  },
  // 키보드 조작 가능
  keyboard: {
      enabled: true,
  },
  // 터치 제스처 설정
  touchRatio: 1,
  touchAngle: 45,
  grabCursor: true,
});

// 신상품 Swiper
const newArrivalsSwiper = new Swiper('#newArrivalsSwiper', {
  slidesPerView: 2,
  spaceBetween: 20,
  centeredSlides: false,
  loop: true,  // ← 무한 루프 추가
  navigation: {
      nextEl: '#newArrivalsSwiper .swiper-button-next',
      prevEl: '#newArrivalsSwiper .swiper-button-prev',
  },
  breakpoints: {
      480: {
          slidesPerView: 2,
          spaceBetween: 20,
      },
      768: {
          slidesPerView: 3,
          spaceBetween: 24,
      },
      1024: {
          slidesPerView: 4,
          spaceBetween: 30,
      }
  },
  // 마우스 휠로 슬라이드 가능
  mousewheel: {
      forceToAxis: true,
  },
  // 키보드 조작 가능
  keyboard: {
      enabled: true,
  },
  // 터치 제스처 설정
  touchRatio: 1,
  touchAngle: 45,
  grabCursor: true,
});

// Swiper 이벤트 리스너 (선택사항)
bestSellerSwiper.on('slideChange', function () {
  console.log('베스트 셀러 슬라이드 변경: ', this.activeIndex);
});

newArrivalsSwiper.on('slideChange', function () {
  console.log('신상품 슬라이드 변경: ', this.activeIndex);
});

// 리사이즈 시 Swiper 업데이트
window.addEventListener('resize', function() {
  bestSellerSwiper.update();
  newArrivalsSwiper.update();
});