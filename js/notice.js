   function toggleAccordion(header) {
            const content = header.nextElementSibling;
            const isActive = header.classList.contains('active');
            
            // 모든 아코디언 닫기
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.classList.remove('active');
            });
            
            // 클릭한 아코디언이 닫혀있었다면 열기
            if (!isActive) {
                header.classList.add('active');
                content.classList.add('active');
            }
        }