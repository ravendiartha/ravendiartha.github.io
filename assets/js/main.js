/**
 * Template Name: iPortfolio
 * Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
 * Updated: Jun 29 2024 with Bootstrap v5.3.3
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');
  const headerEl = document.querySelector('#header');

  function headerToggle() {
    if (!headerEl || !headerToggleBtn) return;
    headerEl.classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }

  if (headerToggleBtn && headerEl) {
    headerToggleBtn.addEventListener('click', headerToggle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (headerEl && headerEl.classList.contains('header-show')) {
        headerToggle();
      }
      const pillNav = document.getElementById('floatingPillNav');
      if (pillNav && pillNav.classList.contains('mobile-open')) {
        pillNav.classList.remove('mobile-open');
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      if (this.parentNode) {
        this.parentNode.classList.toggle('active');
        if (this.parentNode.nextElementSibling) {
          this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
        }
      }
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  const scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (!scrollTop) return;
    window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop, { passive: true });
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    if (typeof AOS === 'undefined') return;
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped && typeof Typed !== 'undefined' && !selectTyped.dataset.typedInit) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    if (typed_strings) {
      selectTyped.dataset.typedInit = '1';
      typed_strings = typed_strings.split(',').map(s => s.trim()).filter(Boolean);
      if (typed_strings.length > 0) {
        new Typed('.typed', {
          strings: typed_strings,
          loop: true,
          typeSpeed: 100,
          backSpeed: 50,
          backDelay: 2000
        });
      }
    }
  }

  /**
   * Initiate Pure Counter
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  /**
   * Animate the skills items on reveal
   */
  if (typeof Waypoint !== 'undefined') {
    let skillsAnimation = document.querySelectorAll('.skills-animation');
    skillsAnimation.forEach((item) => {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function() {
          let progress = item.querySelectorAll('.progress .progress-bar');
          progress.forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    });
  }

  /**
   * Initiate glightbox
   */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /**
   * Init isotope layout and filters
   */
  if (typeof Isotope !== 'undefined' && typeof imagesLoaded !== 'undefined') {
    document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
      const container = isotopeItem.querySelector('.isotope-container');
      if (!container) return;

      let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
      let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
      let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

      let initIsotope = Isotope.data(container) || null;

      imagesLoaded(container, function() {
        initIsotope = Isotope.data(container) || new Isotope(container, {
          itemSelector: '.isotope-item',
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });
        initIsotope.layout();
      });

      isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
        if (filters.dataset.mainIsoBound) return;
        filters.dataset.mainIsoBound = '1';

        filters.addEventListener('click', function() {
          const currentActive = isotopeItem.querySelector('.isotope-filters .filter-active');
          if (currentActive) {
            currentActive.classList.remove('filter-active');
          }
          this.classList.add('filter-active');

          const selectedFilter = this.getAttribute('data-filter') || '*';
          if (initIsotope) {
            initIsotope.arrange({
              filter: selectedFilter
            });
          } else {
            container.querySelectorAll('.isotope-item').forEach(item => {
              item.style.display = (selectedFilter === '*' || item.matches(selectedFilter)) ? '' : 'none';
            });
          }
        });
      });
    });
  }

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      const configEl = swiperElement.querySelector(".swiper-config");
      if (!configEl) return;

      try {
        let config = JSON.parse(configEl.innerHTML.trim());
        if (swiperElement.classList.contains("swiper-tab") && typeof initSwiperWithCustomPagination === 'function') {
          initSwiperWithCustomPagination(swiperElement, config);
        } else {
          new Swiper(swiperElement, config);
        }
      } catch (err) {
        console.warn("Swiper config error:", err);
      }
    });
  }
  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function() {
    if (window.location.hash) {
      try {
        let section = document.querySelector(window.location.hash);
        if (section) {
          setTimeout(() => {
            let scrollMarginTop = parseInt(getComputedStyle(section).scrollMarginTop, 10);
            const offset = Number.isFinite(scrollMarginTop) && scrollMarginTop > 0 ? scrollMarginTop : 84;
            window.scrollTo({
              top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset),
              behavior: 'smooth'
            });
          }, 100);
        }
      } catch (err) {
        // Abaikan jika hash bukan selector valid
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('#navmenu a[href^="#"], .navmenu a[href^="#"]');

  function navmenuScrollspy() {
    let position = window.scrollY + 200;
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash || navmenulink.hash === '#') return;
      let section = null;
      try {
        section = document.querySelector(navmenulink.hash);
      } catch (e) {
        return;
      }
      if (!section) return;

      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy, { passive: true });

  /**
   * Portfolio Scroll Reveal, Typed Role & Isotope Relayout Animation Helper
   */
  (function initPortfolioAnimations() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const enterTargets = document.querySelectorAll(
      ".section-title, .stats-item, .resume-item, .organization-item, .cert-deck-wrapper, .tools-marquee-wrapper, .skill-bento-card, .portfolio-card, .contact-hub-card, .about-photo-3d-card, .about-glass-panel"
    );

    enterTargets.forEach((el, idx) => {
      el.classList.add("anim-enter");
      const delayMs = (idx % 4) * 70;
      el.style.setProperty("--anim-delay", `${delayMs}ms`);
    });

    if (!prefersReducedMotion) {
      document.documentElement.classList.add("anim-ready");
    }

    function revealElement(el) {
      el.classList.add("is-visible");
    }

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -30px 0px"
        }
      );

      enterTargets.forEach((el) => observer.observe(el));

      const checkVisibleNow = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        enterTargets.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh * 0.96 && rect.bottom > 0) {
            revealElement(el);
            observer.unobserve(el);
          }
        });
      };

      window.addEventListener("scroll", checkVisibleNow, { passive: true });
      window.addEventListener("resize", checkVisibleNow, { passive: true });
      requestAnimationFrame(checkVisibleNow);

      setTimeout(() => {
        enterTargets.forEach(revealElement);
      }, 1600);
    } else {
      enterTargets.forEach(revealElement);
    }

    if (typeof PureCounter !== "undefined") {
      new PureCounter();
    }

    const typedTarget = document.querySelector(".typed-role-text");
    if (typedTarget && typeof Typed !== "undefined" && !typedTarget.dataset.typedStarted) {
      const itemsAttr = typedTarget.getAttribute("data-typed-items");
      if (itemsAttr) {
        const strings = itemsAttr.split(",").map((s) => s.trim()).filter(Boolean);
        if (strings.length > 0) {
          typedTarget.dataset.typedStarted = "1";
          typedTarget.textContent = "";
          new Typed(".typed-role-text", {
            strings: strings,
            typeSpeed: 55,
            backSpeed: 32,
            backDelay: 1800,
            loop: true,
            showCursor: false
          });
        }
      }
    }

    const isoContainer = document.querySelector(".isotope-container");
    if (isoContainer && typeof Isotope !== "undefined") {
      const relayout = () => {
        const instance = Isotope.data(isoContainer);
        if (instance && typeof instance.layout === "function") {
          instance.layout();
        }
      };
      if (typeof imagesLoaded !== "undefined") {
        imagesLoaded(isoContainer, relayout);
      }
      setTimeout(relayout, 450);
    }
  })();

})();
