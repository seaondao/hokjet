(function () {
  'use strict';

  // ─── Product image carousel (manual navigation only) ─────────────────────
  const productCarousel = document.getElementById('productCarousel');
  if (!productCarousel) return;

  const slides    = Array.from(productCarousel.querySelectorAll('.product-carousel__slide'));
  const dots      = Array.from(productCarousel.querySelectorAll('.product-carousel__dot'));
  const prevBtn   = productCarousel.querySelector('.product-carousel__arrow--prev');
  const nextBtn   = productCarousel.querySelector('.product-carousel__arrow--next');
  const captionEl = productCarousel.querySelector('.product-carousel__caption');

  const TOTAL = slides.length;
  let current = 0;

  function goTo(index) {
    index = ((index % TOTAL) + TOTAL) % TOTAL;
    if (index === current) return;

    // Pause video on outgoing slide
    const outVideo = slides[current].querySelector('video');
    if (outVideo) outVideo.pause();

    // Transition
    slides[current].classList.remove('is-active');
    slides[index].classList.add('is-active');

    // Play video on incoming slide
    const inVideo = slides[index].querySelector('video');
    if (inVideo) {
      inVideo.currentTime = 0;
      inVideo.play().catch(() => {/* autoplay policy — silent fail */});
    }

    // Update dots
    dots[current].classList.remove('is-active');
    dots[current].setAttribute('aria-selected', 'false');
    dots[index].classList.add('is-active');
    dots[index].setAttribute('aria-selected', 'true');

    // Swap caption
    captionEl.style.opacity = '0';
    const next = slides[index].dataset.caption || '';
    setTimeout(() => {
      captionEl.textContent = next;
      captionEl.style.opacity = '1';
    }, 200);

    current = index;
  }

  // Arrow clicks
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Dot clicks
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });

  // Swipe support (mobile)
  let touchStartX = 0;
  productCarousel.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  productCarousel.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });


  // ─── Product section scroll entrance ──────────────────────────────────────
  const productCopy  = document.querySelector('.product__copy');
  const productWrap  = document.querySelector('.product__image-wrap');

  if (productCopy && productWrap) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(productWrap);
    observer.observe(productCopy);
  }

})();
