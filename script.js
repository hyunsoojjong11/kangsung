// script.js

document.addEventListener('DOMContentLoaded', function() {
    // 모바일 메뉴 토글
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const siteNav = document.querySelector('.site-nav');

    if (menuToggle && siteNav) {
      menuToggle.addEventListener('click', function() {
        try {
          siteNav.classList.toggle('active');
          menuToggle.classList.toggle('active');
        } catch (error) {
          console.error('Error toggling mobile menu:', error.message);
        }
      });
    } else {
      if (!menuToggle) {
        console.warn('Mobile menu toggle button not found in DOM');
      }
      if (!siteNav) {
        console.warn('Site navigation element not found in DOM');
      }
    }
  
    // 스크롤 시 헤더 스타일 변경
    const header = document.querySelector('.site-header');
    let lastScrollTop = 0;

    if (header) {
      window.addEventListener('scroll', function() {
        try {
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
        } catch (error) {
          console.error('Error handling header scroll animation:', error.message);
        }
      });
    } else {
      console.warn('Site header element not found - scroll animations disabled');
    }
  
    // 스크롤 애니메이션
    const animatedElements = document.querySelectorAll('.fade-in, .fade-up, .fade-left, .fade-right');

    function checkInView() {
      try {
        if (!animatedElements || animatedElements.length === 0) {
          return;
        }

        animatedElements.forEach(element => {
          if (!element) return;

          const elementTop = element.getBoundingClientRect().top;
          const windowHeight = window.innerHeight;

          if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
          }
        });
      } catch (error) {
        console.error('Error in scroll animation check:', error.message);
      }
    }

    if (animatedElements.length > 0) {
      window.addEventListener('scroll', checkInView);
      checkInView(); // 페이지 로드 시 초기 체크
    }
  
    // 타임라인 애니메이션
    const timelineItems = document.querySelectorAll('.timeline-item');

    function animateTimeline() {
      try {
        if (!timelineItems || timelineItems.length === 0) {
          return;
        }

        timelineItems.forEach(item => {
          if (!item) return;

          const itemTop = item.getBoundingClientRect().top;
          const windowHeight = window.innerHeight;

          if (itemTop < windowHeight - 80) {
            item.classList.add('visible');
          }
        });
      } catch (error) {
        console.error('Error in timeline animation:', error.message);
      }
    }

    if (timelineItems.length > 0) {
      window.addEventListener('scroll', animateTimeline);
      // 페이지 로드 후 약간의 지연을 주고 애니메이션 실행
      setTimeout(animateTimeline, 500);
    }
  
    // 부드러운 스크롤 (smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        try {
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
            if (siteNav && siteNav.classList.contains('active')) {
              siteNav.classList.remove('active');
            }
          } else {
            console.warn('Scroll target not found:', targetId);
          }
        } catch (error) {
          console.error('Error in smooth scroll navigation:', error.message);
        }
      });
    });
  
    // 문의 폼 제출 처리 (간단 알림)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        try {
          alert('문의가 성공적으로 전송되었습니다. 감사합니다!');
          contactForm.reset();
        } catch (error) {
          console.error('Error submitting contact form:', error.message);
          alert('문의 전송 중 오류가 발생했습니다. 다시 시도해주세요.');
        }
      });
    }

    // 뉴스레터 폼 제출
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        try {
          alert('뉴스레터 구독 신청이 완료되었습니다.');
          newsletterForm.reset();
        } catch (error) {
          console.error('Error submitting newsletter form:', error.message);
          alert('뉴스레터 구독 중 오류가 발생했습니다. 다시 시도해주세요.');
        }
      });
    }
  
    // 통계 숫자 애니메이션
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateNumbers() {
      try {
        if (!statNumbers || statNumbers.length === 0) {
          return;
        }

        statNumbers.forEach(element => {
          if (!element || !element.textContent) {
            console.warn('Stat number element is missing or has no content');
            return;
          }

          const finalValue = element.textContent;
          const isPlus = finalValue.includes('+');
          const numValue = parseInt(finalValue);

          if (isNaN(numValue) || numValue <= 0) {
            console.warn('Invalid number value for animation:', finalValue);
            return;
          }

          // 애니메이션 시작값
          let startValue = 0;
          let animationDuration = 2000; // 2초
          const increment = Math.ceil(numValue / 100);
          const intervalTime = animationDuration / (numValue / increment);

          let counter = setInterval(function() {
            startValue += increment;
            if (startValue >= numValue) {
              startValue = numValue;
              clearInterval(counter);
            }

            if (isPlus) {
              element.textContent = startValue + '+';
            } else {
              element.textContent = startValue + '%';
            }
          }, intervalTime);
        });
      } catch (error) {
        console.error('Error animating statistics numbers:', error.message);
      }
    }
    
    // 통계 섹션이 화면에 표시될 때만 애니메이션 실행
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      // IntersectionObserver 브라우저 지원 확인
      if ('IntersectionObserver' in window) {
        try {
          const observer = new IntersectionObserver((entries) => {
            try {
              if (entries[0].isIntersecting) {
                animateNumbers();
                observer.disconnect();
              }
            } catch (error) {
              console.error('Error in IntersectionObserver callback:', error.message);
            }
          });

          observer.observe(statsSection);
        } catch (error) {
          console.error('Error creating IntersectionObserver:', error.message);
          // Fallback: 즉시 애니메이션 실행
          animateNumbers();
        }
      } else {
        console.warn('IntersectionObserver not supported - running animation immediately');
        // Fallback: IntersectionObserver를 지원하지 않는 브라우저에서는 즉시 실행
        animateNumbers();
      }
    }

    // 포트폴리오 필터링
    const portfolioCategories = document.querySelectorAll('.portfolio-category');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (portfolioCategories.length > 0 && portfolioItems.length > 0) {
      portfolioCategories.forEach(category => {
        category.addEventListener('click', function() {
          try {
            // 활성 카테고리 업데이트
            portfolioCategories.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');

            // 선택한 카테고리 가져오기
            const selectedCategory = this.getAttribute('data-category');

            if (!selectedCategory) {
              console.warn('Portfolio category missing data-category attribute');
              return;
            }

            // 포트폴리오 아이템 필터링
            portfolioItems.forEach(item => {
              if (!item) return;

              const itemCategory = item.getAttribute('data-category');
              if (selectedCategory === 'all' || selectedCategory === itemCategory) {
                item.style.display = 'block';
                // 애니메이션을 위한 클래스 추가
                setTimeout(() => {
                  if (item) {
                    item.classList.add('visible');
                  }
                }, 10);
              } else {
                item.classList.remove('visible');
                setTimeout(() => {
                  if (item) {
                    item.style.display = 'none';
                  }
                }, 300); // 트랜지션 시간에 맞추기
              }
            });
          } catch (error) {
            console.error('Error filtering portfolio items:', error.message);
          }
        });
      });

      // 페이지 로드 시 모든 항목 표시
      try {
        portfolioItems.forEach(item => {
          if (item) {
            item.classList.add('visible');
          }
        });
      } catch (error) {
        console.error('Error initializing portfolio items visibility:', error.message);
      }
    } else {
      if (portfolioCategories.length === 0) {
        console.warn('No portfolio categories found');
      }
      if (portfolioItems.length === 0) {
        console.warn('No portfolio items found');
      }
    }

    // 포트폴리오 이미지 호버 효과
    const portfolioOverlays = document.querySelectorAll('.portfolio-image');
    if (portfolioOverlays.length > 0) {
      portfolioOverlays.forEach(overlay => {
        overlay.addEventListener('mouseenter', function() {
          try {
            const overlayElement = this.querySelector('.portfolio-overlay');
            if (overlayElement) {
              overlayElement.classList.add('active');
            } else {
              console.warn('Portfolio overlay element not found within portfolio image');
            }
          } catch (error) {
            console.error('Error in portfolio hover effect (mouseenter):', error.message);
          }
        });
        overlay.addEventListener('mouseleave', function() {
          try {
            const overlayElement = this.querySelector('.portfolio-overlay');
            if (overlayElement) {
              overlayElement.classList.remove('active');
            }
          } catch (error) {
            console.error('Error in portfolio hover effect (mouseleave):', error.message);
          }
        });
      });
    }

    // 테스티모니얼 슬라이더
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
      try {
        let currentSlide = 0;
        const slides = testimonialSlider.querySelectorAll('.testimonial-item');
        const totalSlides = slides.length;

        if (totalSlides === 0) {
          console.warn('No testimonial items found in slider');
        } else {
          // 초기 슬라이드 활성화
          slides[0].classList.add('active');

          // 슬라이더 자동 재생
          if (totalSlides > 1) {
            setInterval(() => {
              try {
                if (slides[currentSlide]) {
                  slides[currentSlide].classList.remove('active');
                }
                currentSlide = (currentSlide + 1) % totalSlides;
                if (slides[currentSlide]) {
                  slides[currentSlide].classList.add('active');
                }
              } catch (error) {
                console.error('Error in testimonial slider rotation:', error.message);
              }
            }, 5000);
          }
        }
      } catch (error) {
        console.error('Error initializing testimonial slider:', error.message);
      }
    }

    // Scroll to Top 버튼 기능
    try {
      // 버튼 생성
      let scrollBtn = document.createElement('button');
      scrollBtn.className = 'scroll-to-top';
      scrollBtn.title = '맨 위로';
      scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

      if (document.body) {
        document.body.appendChild(scrollBtn);

        // 스크롤 이벤트
        window.addEventListener('scroll', function() {
          try {
            if (window.scrollY > 300) {
              scrollBtn.style.display = 'flex';
            } else {
              scrollBtn.style.display = 'none';
            }
          } catch (error) {
            console.error('Error in scroll-to-top button visibility toggle:', error.message);
          }
        });

        // 클릭 시 맨 위로 이동
        scrollBtn.addEventListener('click', function() {
          try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } catch (error) {
            console.error('Error scrolling to top:', error.message);
            // Fallback: 즉시 이동
            window.scrollTo(0, 0);
          }
        });
      } else {
        console.error('Cannot create scroll-to-top button: document.body not available');
      }
    } catch (error) {
      console.error('Error creating scroll-to-top button:', error.message);
    }
  });
  