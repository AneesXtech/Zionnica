document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // PAGE LOADER FADEOUT
  // ==========================================
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 800);
    });

    // Fallback if loading is too slow or window load event fired
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.visibility = 'hidden';
      }, 800);
    }, 1500);
  }


  // ==========================================
  // STICKY HEADER
  // ==========================================
  const header = document.getElementById('header');
  const scrollThreshold = 80;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();


  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.navbar_link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }


  // ==========================================
  // GENERIC SLIDER CONTROLLER FUNCTION
  // ==========================================
  const initSlider = ({ trackId, prevId, nextId, stepPercentage, gapPx, visibleCount, centerActive, defaultIndex = 0 }) => {
    const track = document.getElementById(trackId);
    if (!track) return;

    // Check if slider is already initialized on this element
    if (track.dataset.sliderInitialized) {
      // Update properties and re-render without attaching new event listeners
      track.updateConfig({ visibleCount, gapPx, centerActive });
      return;
    }

    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    if (!prevBtn || !nextBtn) return;

    let currentIndex = defaultIndex;
    const slides = track.children;
    const container = track.parentElement;

    let currentVisibleCount = visibleCount;
    let currentGapPx = gapPx;
    let currentCenterActive = centerActive;

    const updateSlider = () => {
      const isDesktop = window.innerWidth > 1024;
      const maxIndex = (currentCenterActive && isDesktop) ? (slides.length - 1) : Math.max(0, slides.length - currentVisibleCount);

      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }

      const slideWidth = slides[0].offsetWidth;
      const containerWidth = container.offsetWidth;

      let offset = 0;
      if (currentCenterActive && isDesktop) {
        // Center the active slide on desktop viewport
        offset = currentIndex * (slideWidth + currentGapPx) - (containerWidth - slideWidth) / 2;

        // Toggle active slide class for scaling and opacity styles
        for (let i = 0; i < slides.length; i++) {
          if (i === currentIndex) {
            slides[i].classList.add('is-active');
          } else {
            slides[i].classList.remove('is-active');
          }
        }
      } else {
        // Standard slider behavior
        offset = currentIndex * (slideWidth + currentGapPx);
        for (let i = 0; i < slides.length; i++) {
          slides[i].classList.remove('is-active');
        }
      }

      track.style.transform = `translateX(-${offset}px)`;

      // Update button state
      prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
      prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
      nextBtn.style.opacity = currentIndex === maxIndex ? '0.3' : '1';
      nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
    };

    // Attach click events
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    nextBtn.addEventListener('click', () => {
      const isDesktop = window.innerWidth > 1024;
      const maxIndex = (currentCenterActive && isDesktop) ? (slides.length - 1) : Math.max(0, slides.length - currentVisibleCount);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });

    // Handle window resize recalculation
    window.addEventListener('resize', () => {
      const isDesktop = window.innerWidth > 1024;
      currentIndex = (currentCenterActive && isDesktop) ? defaultIndex : 0;
      updateSlider();
    });

    // Expose config update method
    track.updateConfig = ({ visibleCount, gapPx, centerActive }) => {
      currentVisibleCount = visibleCount;
      currentGapPx = gapPx;
      currentCenterActive = centerActive;
      updateSlider();
    };

    // Mark element as initialized
    track.dataset.sliderInitialized = "true";

    // Initial render
    updateSlider();
  };

  // 1. Initialize Regions Slider
  // Dest visibleCount: Desktop=3, Tablet=2, Mobile=1
  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  initSlider({
    trackId: 'dest-slider-track',
    prevId: 'dest-prev-btn',
    nextId: 'dest-next-btn',
    gapPx: 30,
    visibleCount: getVisibleCount(),
    centerActive: true,
    defaultIndex: 1
  });

  // 2. Initialize Services Slider
  initSlider({
    trackId: 'itinerary-slider-track',
    prevId: 'itinerary-prev-btn',
    nextId: 'itinerary-next-btn',
    gapPx: 30,
    visibleCount: getVisibleCount()
  });

  // Recalculate slider visible items on resize
  window.addEventListener('resize', () => {
    initSlider({
      trackId: 'dest-slider-track',
      prevId: 'dest-prev-btn',
      nextId: 'dest-next-btn',
      gapPx: 30,
      visibleCount: getVisibleCount(),
      centerActive: true,
      defaultIndex: 1
    });
    initSlider({
      trackId: 'itinerary-slider-track',
      prevId: 'itinerary-prev-btn',
      nextId: 'itinerary-next-btn',
      gapPx: 30,
      visibleCount: getVisibleCount()
    });
  });


  // ==========================================
  // SWIPER TESTIMONIAL SLIDER
  // ==========================================
  const testiSlider = new Swiper('#testiSlider1', {
    slidesPerView: 1,
    spaceBetween: 24,
    centeredSlides: true,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.testi-swiper-button-next',
      prevEl: '.testi-swiper-button-prev',
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        centeredSlides: false,
      },
      992: {
        slidesPerView: 2.8,
        centeredSlides: true,
      },
      1200: {
        slidesPerView: 3,
        centeredSlides: true,
      },
      1400: {
        slidesPerView: 3,
        centeredSlides: true,
      }
    }
  });


  // ==========================================
  // HERO HEADER VIDEO LIGHTBOX MODAL
  // ==========================================
  const lightboxTrigger = document.querySelector('.lightbox-v1, .home-about_lightbox');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalMessage = document.getElementById('modal-message');

  const showSuccessModal = (message) => {
    if (modalOverlay && modalMessage) {
      modalMessage.textContent = message;
      modalOverlay.style.display = 'flex';
    }
  };


  // ==========================================
  // FORM HANDLING
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      
      const checkboxes = document.querySelectorAll('input[name="interest"]:checked');
      const interests = Array.from(checkboxes).map(cb => cb.parentNode.textContent.trim());

      console.log('Form Submitted:', { name, email, subject, interests });
      
      contactForm.reset();
      
      showSuccessModal(`Thank you, ${name}! Your inquiry for "${subject}" has been successfully logged. We will contact you at ${email} within 24 hours. You can also contact us directly at zionnicaragua@gmail.com.`);
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      const email = emailInput.value;

      console.log('Newsletter subscription:', email);
      newsletterForm.reset();
      
      showSuccessModal(`Thank you for subscribing! We've registered ${email} to receive our Central American relocation guides and travel updates.`);
    });
  }


  // ==========================================
  // DESTINATION SEARCH LOGIC
  // ==========================================
  const searchForm = document.getElementById('destination-search-form');
  const searchInput = document.getElementById('destination-search-input');
  const popularLinks = document.querySelectorAll('.search-bar_popular-link');

  const performDestinationSearch = (query) => {
    if (!query) return;
    const q = query.toLowerCase().trim();

    // Scroll to destinations section
    const destinationsSection = document.getElementById('destinations');
    if (destinationsSection) {
      destinationsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Determine target slide index based on keywords
    let matchedIndex = -1;
    const mappings = [
      { index: 0, keywords: ['beach', 'surf', 'ocean', 'coast', 'san juan', 'popoyo'] },
      { index: 1, keywords: ['colonial', 'city', 'cities', 'granada', 'history', 'culture'] },
      { index: 2, keywords: ['volcano', 'hiking', 'hike', 'adventure'] },
      { index: 3, keywords: ['island', 'ometepe', 'tranquil', 'water'] },
      { index: 4, keywords: ['nature', 'wildlife', 'rainforest', 'waterfall', 'fall'] },
      { index: 5, keywords: ['retirement', 'tour', 'retire', 'expat', 'invest'] }
    ];

    for (const map of mappings) {
      if (map.keywords.some(keyword => q.includes(keyword))) {
        matchedIndex = map.index;
        break;
      }
    }

    // If a slide is matched, navigate the slider to it after a short delay (for scroll finish)
    if (matchedIndex !== -1) {
      setTimeout(() => {
        const prevBtn = document.getElementById('dest-prev-btn');
        const nextBtn = document.getElementById('dest-next-btn');
        if (prevBtn && nextBtn) {
          // Reset slider to index 0 by clicking Prev button
          for (let i = 0; i < 6; i++) {
            prevBtn.click();
          }
          // Click Next button to slide to the matchedIndex
          for (let i = 0; i < matchedIndex; i++) {
            nextBtn.click();
          }
        }
      }, 500);
    }
  };

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performDestinationSearch(searchInput.value);
    });
  }

  popularLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const text = link.textContent.trim();
      if (searchInput) {
        searchInput.value = text;
      }
      performDestinationSearch(text);
    });
  });


  // ==========================================
  // HERO SCROLL ARROW DOWN
  // ==========================================
  const arrowDown = document.getElementById('hero-arrow-down');
  if (arrowDown) {
    arrowDown.addEventListener('click', () => {
      const targetSection = document.getElementById('about');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ==========================================
  // TIMELINE PROGRESS SCROLL ANIMATION
  // ==========================================
  const initTimelineProgress = () => {
    const fill = document.getElementById('timeline-fill');
    const steps = document.querySelectorAll('.timeline_step');
    const wrapper = document.querySelector('.how-it-works_timeline-wrapper');
    
    if (!fill || !wrapper) return;
    
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const activationPoint = windowHeight * 0.65; // activation trigger line
      
      const firstRect = steps[0].getBoundingClientRect();
      const lastRect = steps[steps.length - 1].getBoundingClientRect();
      
      const yStart = firstRect.top;
      const yEnd = lastRect.top;
      
      const totalDist = yEnd - yStart;
      const currentProgress = activationPoint - yStart;
      
      let percentage = (currentProgress / totalDist) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      
      fill.style.height = `${percentage}%`;
      
      // Highlight step nodes that have been crossed by the viewport scroll position
      steps.forEach((step) => {
        const stepRect = step.getBoundingClientRect();
        if (stepRect.top < activationPoint) {
          step.classList.add('active');
        } else {
          step.classList.remove('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll(); // Run once initially in case user lands on it
  };

  initTimelineProgress();

  // Ensure hero video loops and plays continuously
  const heroVideo = document.querySelector('.home-header_background-video');
  if (heroVideo) {
    // Force play if autoplay was blocked by browser policies
    const forcePlayVideo = () => {
      heroVideo.play().catch(() => {});
    };

    // Try playing immediately
    forcePlayVideo();

    // Setup fallback play on first user interaction
    const playOnInteraction = () => {
      forcePlayVideo();
      document.removeEventListener('click', playOnInteraction);
      document.removeEventListener('scroll', playOnInteraction);
      document.removeEventListener('touchstart', playOnInteraction);
    };
    document.addEventListener('click', playOnInteraction);
    document.addEventListener('scroll', playOnInteraction);
    document.addEventListener('touchstart', playOnInteraction);

    // Failsafe loop if browser fails to respect the loop attribute
    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      heroVideo.play().catch(() => {});
    });
  }

  // ==========================================
  // BACK TO TOP BUTTON LOGIC
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // CUSTOM CURSOR INTERACTIVE FOLLOW LOGIC
  // ==========================================
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');

  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      // Direct placement of dot
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      
      // Floating follow placement of outer circle
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Detect mouseenter/mouseleave on all clickable elements
    const updateCursorHoverState = () => {
      const hoverElements = document.querySelectorAll(
        'a, button, input, select, textarea, [role="button"], .destinations_arrow, .itineraries-slide_slide, .timeline_step'
      );
      
      hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          document.body.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
          document.body.classList.remove('cursor-hover');
        });
      });
    };
    
    updateCursorHoverState();
  }

});
