// header.js - 기존 코드에 추가하거나 새로 만드세요

document.addEventListener('DOMContentLoaded', function() {
    // 모바일 메뉴 요소들
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileClose = document.getElementById('mobileClose');
    const mobileToggles = document.querySelectorAll('.mobile-toggle');
    const searchToggle = document.querySelector('.search-toggle');
    const searchContainer = document.querySelector('.search-container');

    // 햄버거 메뉴 클릭 - 모바일 메뉴 열기
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.add('active');
            mobileMenu.classList.add('active');
            mobileOverlay.classList.add('active');
            document.body.classList.add('no-scroll'); // 스크롤 방지
        });
    }

    // 모바일 메뉴 닫기 함수
    function closeMobileMenu() {
        if (hamburger) hamburger.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll'); // 스크롤 복원
        
        // 모든 서브메뉴 닫기
        mobileToggles.forEach(toggle => {
            toggle.classList.remove('active');
            const submenu = toggle.nextElementSibling;
            if (submenu) {
                submenu.classList.remove('active');
            }
        });
    }

    // 닫기 버튼 클릭
    if (mobileClose) {
        mobileClose.addEventListener('click', closeMobileMenu);
    }

    // 오버레이 클릭 - 모바일 메뉴 닫기
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    // ESC 키로 모바일 메뉴 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // 모바일 서브메뉴 토글 기능
    mobileToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const submenu = this.nextElementSibling;
            const isActive = this.classList.contains('active');

            // 다른 모든 메뉴 닫기
            mobileToggles.forEach(otherToggle => {
                if (otherToggle !== this) {
                    otherToggle.classList.remove('active');
                    const otherSubmenu = otherToggle.nextElementSibling;
                    if (otherSubmenu) {
                        otherSubmenu.classList.remove('active');
                    }
                }
            });

            // 현재 메뉴 토글
            if (isActive) {
                this.classList.remove('active');
                if (submenu) {
                    submenu.classList.remove('active');
                }
            } else {
                this.classList.add('active');
                if (submenu) {
                    submenu.classList.add('active');
                }
            }
        });
    });

    // 윈도우 리사이즈 시 모바일 메뉴 닫기 (데스크톱으로 전환 시)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenu && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // 데스크톱 검색 기능
    if (searchToggle && searchContainer) {
        searchToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            searchContainer.classList.toggle('active');
        });

        // 검색 컨테이너 외부 클릭 시 닫기
        document.addEventListener('click', function(e) {
            if (!searchContainer.contains(e.target)) {
                searchContainer.classList.remove('active');
            }
        });
    }

    // 모바일 검색 폼 기능
    const mobileSearchForm = document.querySelector('.mobile-search-form');
    if (mobileSearchForm) {
        mobileSearchForm.addEventListener('submit', function(e) {
            const searchInput = this.querySelector('.mobile-search-input');
            if (searchInput.value.trim() === '') {
                e.preventDefault();
                alert('검색어를 입력해주세요.');
                searchInput.focus();
            }
        });
    }

    // 데스크톱 검색 폼 기능
    const desktopSearchForm = document.querySelector('.search-form');
    if (desktopSearchForm) {
        desktopSearchForm.addEventListener('submit', function(e) {
            const searchInput = this.querySelector('.search-input');
            if (searchInput.value.trim() === '') {
                e.preventDefault();
                alert('검색어를 입력해주세요.');
                searchInput.focus();
            }
        });
    }

    // 네비게이션 호버 효과 (서브네비 박스 기능)
    const navItems = document.querySelectorAll('.nav-menu > ul > li');
    const subnavBox = document.querySelector('.subnav-box');
    const subnavContent = document.querySelector('.subnav-content');

    // 서브메뉴 데이터 (실제로는 HTML에서 가져와야 함)
    const submenus = {
        'SHOP': ['New Products', '베스트 · Best Seller', '리빙 · Living', '주방 · Kitchen', '욕실 · Bathroom', '선물 · Gift', 'SALE'],
        '브랜드 이야기': ['Brand Story', 'Save a Life'],
        '같이의 가치': ['자원순환', '환경 프로그램'],
        '문의사항': ['리뷰', '1:1 문의', '대량주문']
    };

    navItems.forEach(item => {
        const link = item.querySelector('a');
        const menuText = link.textContent.trim();

        if (submenus[menuText]) {
            item.addEventListener('mouseenter', function() {
                if (subnavContent) {
                    subnavContent.innerHTML = '';
                    submenus[menuText].forEach(submenuItem => {
                        const submenuLink = document.createElement('a');
                        submenuLink.href = '#';
                        submenuLink.textContent = submenuItem;
                        subnavContent.appendChild(submenuLink);
                    });
                    subnavContent.classList.add('active');
                }
                item.classList.add('active');
            });

            item.addEventListener('mouseleave', function() {
                if (subnavContent) {
                    subnavContent.classList.remove('active');
                }
                item.classList.remove('active');
            });
        }
    });

    // 서브네비 박스 호버 유지
    if (subnavBox) {
        subnavBox.addEventListener('mouseenter', function() {
            if (subnavContent) {
                subnavContent.classList.add('active');
            }
        });

        subnavBox.addEventListener('mouseleave', function() {
            if (subnavContent) {
                subnavContent.classList.remove('active');
            }
            navItems.forEach(item => {
                item.classList.remove('active');
            });
        });
    }

    // 마이페이지 드롭다운 기능 개선
    const mypageContainer = document.querySelector('.mypage');
    const mypageSub = document.querySelector('.mypagesub');

    if (mypageContainer && mypageSub) {
        let mypageTimeout;

        mypageContainer.addEventListener('mouseenter', function() {
            clearTimeout(mypageTimeout);
            mypageSub.style.display = 'flex';
        });

        mypageContainer.addEventListener('mouseleave', function() {
            mypageTimeout = setTimeout(() => {
                mypageSub.style.display = 'none';
            }, 200);
        });

        // 드롭다운 메뉴에 마우스 오버 시 타임아웃 취소
        mypageSub.addEventListener('mouseenter', function() {
            clearTimeout(mypageTimeout);
        });

        mypageSub.addEventListener('mouseleave', function() {
            mypageTimeout = setTimeout(() => {
                mypageSub.style.display = 'none';
            }, 200);
        });
    }

    // 페이지 로드 시 초기화
    function initializeHeader() {
        // 모바일 메뉴 초기 상태
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
        }
        if (mobileOverlay) {
            mobileOverlay.classList.remove('active');
        }
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        
        // 스크롤 잠금 해제
        document.body.classList.remove('no-scroll');
        
        // 검색창 초기 상태
        if (searchContainer) {
            searchContainer.classList.remove('active');
        }
        
        // 서브네비 초기 상태
        if (subnavContent) {
            subnavContent.classList.remove('active');
        }
    }

    // 초기화 실행
    initializeHeader();

    // 스크롤 시 헤더 효과 (선택사항)
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 아래로 스크롤 - 헤더 숨기기 (선택사항)
            // header.style.transform = 'translateY(-100%)';
        } else {
            // 위로 스크롤 - 헤더 보이기
            if (header) {
                header.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });

    // 터치 디바이스 대응
    if ('ontouchstart' in window) {
        // 터치 디바이스에서 호버 효과 개선
        navItems.forEach(item => {
            const link = item.querySelector('a');
            link.addEventListener('touchstart', function(e) {
                // 터치 시작 시 다른 모든 호버 상태 제거
                navItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
            });
        });

        // 터치 외부 영역 클릭 시 모든 호버 상태 제거
        document.addEventListener('touchstart', function(e) {
            if (!e.target.closest('.nav-menu') && !e.target.closest('.subnav-box')) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                });
                if (subnavContent) {
                    subnavContent.classList.remove('active');
                }
            }
        });
    }

    // 키보드 네비게이션 지원
    document.addEventListener('keydown', function(e) {
        // Tab 키로 네비게이션 시 포커스 표시
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // 접근성을 위한 ARIA 속성 업데이트
    function updateAriaAttributes() {
        if (mobileMenu) {
            const isOpen = mobileMenu.classList.contains('active');
            if (hamburger) {
                hamburger.setAttribute('aria-expanded', isOpen);
            }
            mobileMenu.setAttribute('aria-hidden', !isOpen);
        }
    }

    // 모바일 메뉴 상태 변경 시 ARIA 속성 업데이트
    const observer = new MutationObserver(updateAriaAttributes);
    if (mobileMenu) {
        observer.observe(mobileMenu, { 
            attributes: true, 
            attributeFilter: ['class'] 
        });
    }
});

// 페이지 언로드 시 정리
window.addEventListener('beforeunload', function() {
    document.body.classList.remove('no-scroll');
});