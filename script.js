// script.js

document.addEventListener('DOMContentLoaded', function() {
    // 모바일 메뉴 토글
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const siteNav = document.querySelector('.site-nav');
    
    if (menuToggle) {
      menuToggle.addEventListener('click', function() {
        siteNav.classList.toggle('active');
        menuToggle.classList.toggle('active');
      });
    }
  
    // 스크롤 시 헤더 스타일 변경
    const header = document.querySelector('.site-header');
    let lastScrollTop = 0;
  
    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > 100) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
      
      if (scrollTop > lastScrollTop && scrollTop > 300) {
        header.classList.add('header-hidden');
      } else {
        header.classList.remove('header-hidden');
      }
      
      lastScrollTop = scrollTop;
    });
  
    // 스크롤 애니메이션
    const animatedElements = document.querySelectorAll('.fade-in, .fade-up, .fade-left, .fade-right');
    
    function checkInView() {
      animatedElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
          element.classList.add('visible');
        }
      });
    }
    
    window.addEventListener('scroll', checkInView);
    checkInView(); // 페이지 로드 시 초기 체크
  
    // 타임라인 애니메이션
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    function animateTimeline() {
      timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (itemTop < windowHeight - 80) {
          item.classList.add('visible');
        }
      });
    }
    
    window.addEventListener('scroll', animateTimeline);
    // 페이지 로드 후 약간의 지연을 주고 애니메이션 실행
    setTimeout(animateTimeline, 500);
  
    // 부드러운 스크롤 (smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetEl = document.querySelector(targetId);
        
        if (targetEl) {
          e.preventDefault();
          window.scrollTo({
            top: targetEl.offsetTop - 100,
            behavior: 'smooth'
          });
          
          // 메뉴 닫기 (모바일)
          if (siteNav.classList.contains('active')) {
            siteNav.classList.remove('active');
          }
        }
      });
    });
  
    // 문의 폼 제출 처리 (간단 알림)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('문의가 성공적으로 전송되었습니다. 감사합니다!');
        contactForm.reset();
      });
    }
  
    // 뉴스레터 폼 제출
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('뉴스레터 구독 신청이 완료되었습니다.');
        newsletterForm.reset();
      });
    }
  
    // 통계 숫자 애니메이션
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateNumbers() {
      statNumbers.forEach(element => {
        const finalValue = element.textContent;
        const isPlus = finalValue.includes('+');
        const numValue = parseInt(finalValue);
        
        // 애니메이션 시작값
        let startValue = 0;
        let animationDuration = 2000; // 2초
        let counter = setInterval(function() {
          startValue += 1;
          if (isPlus) {
            element.textContent = startValue + '+';
          } else {
            element.textContent = startValue + '%';
          }
          
          if (startValue >= numValue) {
            clearInterval(counter);
          }
        }, animationDuration / numValue);
      });
    }
    
    // 통계 섹션이 화면에 표시될 때만 애니메이션 실행
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          animateNumbers();
          observer.disconnect();
        }
      });
      
      observer.observe(statsSection);
    }

    // 포트폴리오 필터링
    const portfolioCategories = document.querySelectorAll('.portfolio-category');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioCategories.length > 0) {
      portfolioCategories.forEach(category => {
        category.addEventListener('click', function() {
          // 활성 카테고리 업데이트
          portfolioCategories.forEach(cat => cat.classList.remove('active'));
          this.classList.add('active');

          // 선택한 카테고리 가져오기
          const selectedCategory = this.getAttribute('data-category');

          // 포트폴리오 아이템 필터링
          portfolioItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (selectedCategory === 'all' || selectedCategory === itemCategory) {
              item.style.display = 'block';
              // 애니메이션을 위한 클래스 추가
              setTimeout(() => {
                item.classList.add('visible');
              }, 10);
            } else {
              item.classList.remove('visible');
              setTimeout(() => {
                item.style.display = 'none';
              }, 300); // 트랜지션 시간에 맞추기
            }
          });
        });
      });

      // 페이지 로드 시 모든 항목 표시
      portfolioItems.forEach(item => {
        item.classList.add('visible');
      });
    }

    // 포트폴리오 이미지 호버 효과
    const portfolioOverlays = document.querySelectorAll('.portfolio-image');
    if (portfolioOverlays.length > 0) {
      portfolioOverlays.forEach(overlay => {
        overlay.addEventListener('mouseenter', function() {
          this.querySelector('.portfolio-overlay').classList.add('active');
        });
        overlay.addEventListener('mouseleave', function() {
          this.querySelector('.portfolio-overlay').classList.remove('active');
        });
      });
    }

    // 테스티모니얼 슬라이더
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
      let currentSlide = 0;
      const slides = testimonialSlider.querySelectorAll('.testimonial-item');
      const totalSlides = slides.length;
      
      // 초기 슬라이드 활성화
      if (slides.length > 0) {
        slides[0].classList.add('active');
      }
      
      // 슬라이더 자동 재생
      if (totalSlides > 1) {
        setInterval(() => {
          slides[currentSlide].classList.remove('active');
          currentSlide = (currentSlide + 1) % totalSlides;
          slides[currentSlide].classList.add('active');
        }, 5000);
      }
    }

    // Scroll to Top 버튼 기능
    // 버튼 생성
    let scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.title = '맨 위로';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);

    // 스크롤 이벤트
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        scrollBtn.style.display = 'flex';
      } else {
        scrollBtn.style.display = 'none';
      }
    });

    // 클릭 시 맨 위로 이동
    scrollBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  