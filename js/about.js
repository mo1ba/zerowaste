// Intersection Observer 옵션
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.3
};

// 섹션 & 페이지네이션
const sections = document.querySelectorAll('.section');
const paginationDots = document.querySelectorAll('.pagination-dot');

// IntersectionObserver 콜백
const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionIndex = Array.from(sections).indexOf(entry.target);

            // 페이지네이션 활성화
            paginationDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === sectionIndex);
            });

            // 섹션별 콘텐츠 애니메이션
            const hero = entry.target.querySelector('.hero-content');
            const story = entry.target.querySelector('.content-box');
            const exp = entry.target.querySelector('.section3-content');
            if (hero) hero.classList.add('visible');
            if (story) story.classList.add('visible');
            if (exp) exp.classList.add('visible');

            // 스크롤 인디케이터 숨기기
            if (sectionIndex > 0) {
                const indicator = document.querySelector('.scroll-indicator');
                if (indicator) indicator.style.opacity = '0';
            }
        }
    });
};

// 옵저버 생성
const observer = new IntersectionObserver(observerCallback, observerOptions);
sections.forEach(sec => observer.observe(sec));

// 페이지네이션 클릭 이벤트
paginationDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
        sections[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// 페이지네이션 표시/숨김 제어
let isScrolling = false;
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            updatePaginationPosition();
            isScrolling = false;
        });
        isScrolling = true;
    }
});
function updatePaginationPosition() {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const pagination = document.querySelector('.pagination');
    if (pagination) {
        if (scrolled < windowHeight * 3) {
            pagination.style.opacity = '1';
            pagination.style.pointerEvents = 'auto';
        } else {
            pagination.style.opacity = '0';
            pagination.style.pointerEvents = 'none';
        }
    }
}

// 페이지 로드 시 초기화
window.addEventListener('load', () => {
    const firstHero = document.querySelector('.hero-content');
    if (firstHero) setTimeout(() => firstHero.classList.add('visible'), 100);
    updatePaginationPosition();
});

// 리사이즈 시 현재 섹션 맞추기
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const current = Math.round(window.pageYOffset / window.innerHeight);
        if (sections[current]) {
            sections[current].scrollIntoView({ behavior: 'auto' });
        }
    }, 250);
});

// 마우스 휠 기반 섹션 단위 스크롤 (선택사항)
let canScroll = true;
let scrollTimeout;
function handleSectionScroll(e) {
    const scrolled = window.pageYOffset;
    const sectionHeight = window.innerHeight;
    if (scrolled < sectionHeight * 3 && canScroll) {
        e.preventDefault();
        canScroll = false;
        const current = Math.round(scrolled / sectionHeight);
        let target = current;
        if (e.deltaY > 0 && current < 2) target++;
        else if (e.deltaY < 0 && current > 0) target--;
        if (target !== current) sections[target].scrollIntoView({ behavior: 'smooth' });
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => canScroll = true, 1000);
    }
}
// window.addEventListener('wheel', handleSectionScroll, { passive: false });

// 모바일 스와이프
let touchStartY = 0;
document.addEventListener('touchstart', e => touchStartY = e.touches[0].clientY, { passive: true });
document.addEventListener('touchend', e => {
    const touchEndY = e.changedTouches[0].clientY;
    handleSwipe(touchEndY);
}, { passive: true });

function handleSwipe(touchEndY) {
    const scrolled = window.pageYOffset;
    const sectionHeight = window.innerHeight;
    if (scrolled < sectionHeight * 3) {
        const diff = touchStartY - touchEndY;
        if (Math.abs(diff) > 50) {
            const current = Math.round(scrolled / sectionHeight);
            if (diff > 0 && current < 2) sections[current + 1].scrollIntoView({ behavior: 'smooth' });
            else if (diff < 0 && current > 0) sections[current - 1].scrollIntoView({ behavior: 'smooth' });
        }
    }
}
