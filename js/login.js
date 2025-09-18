 document.addEventListener('DOMContentLoaded', function() {
            const loginForm = document.getElementById('loginForm');
            const loginButton = document.querySelector('.login-button');

            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;

                // 간단한 유효성 검사
                if (!email || !password) {
                    alert('이메일과 비밀번호를 모두 입력해주세요.');
                    return;
                }

                // 로딩 상태 표시
                loginButton.classList.add('loading');
                loginButton.textContent = '';

                // 실제 로그인 처리 (여기서는 시뮬레이션)
                setTimeout(() => {
                    // 로그인 성공 시뮬레이션
                    alert('로그인 성공!');
                    
                    // 메인 페이지로 이동
                    window.location.href = './index.html';
                    
                    // 로딩 상태 해제
                    loginButton.classList.remove('loading');
                    loginButton.textContent = '로그인';
                }, 2000);
            });

            // 소셜 로그인 버튼들
            const socialButtons = document.querySelectorAll('.social-button');
            socialButtons.forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const provider = this.textContent.trim();
                    alert(`${provider} 로그인 기능은 준비 중입니다.`);
                });
            });

            // 비밀번호 찾기
            const forgotPassword = document.querySelector('.forgot-password');
            forgotPassword.addEventListener('click', function(e) {
                e.preventDefault();
                alert('비밀번호 찾기 기능은 준비 중입니다.');
            });

            // 입력 필드 애니메이션
            const inputs = document.querySelectorAll('.form-input');
            inputs.forEach(input => {
                input.addEventListener('focus', function() {
                    this.parentElement.classList.add('focused');
                });

                input.addEventListener('blur', function() {
                    if (!this.value) {
                        this.parentElement.classList.remove('focused');
                    }
                });
            });
        });