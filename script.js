/* ============================================================
   MALIK PORTFOLIO — script.js
   ============================================================ */

/* ========================
   1. LAMP TOGGLE
======================== */
function toggleLamp() {
  document.body.classList.toggle('on');
}

/* ========================
   2. SMOOTH SCROLL
   Custom easing: easeInOutQuart
   Lebih halus dari scrollIntoView
   bawaan browser yang kadang patah
======================== */
function smoothScrollTo(targetY, duration) {
  const startY = window.scrollY;
  const diff   = targetY - startY;
  let   start  = null;

  function easeInOutQuart(t) {
    return t < 0.5
      ? 8 * t * t * t * t
      : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function step(timestamp) {
    if (!start) start = timestamp;
    const elapsed  = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * easeInOutQuart(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* Tangkap semua link navbar */
document.querySelectorAll('.navbar a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').substring(1);
    const target   = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();

    /* Hitung posisi target dikurangi tinggi navbar
       agar section tidak tertutup */
    const navbarH = document.querySelector('.navbar').offsetHeight || 0;
    const targetY = target.getBoundingClientRect().top + window.scrollY - navbarH;

    smoothScrollTo(targetY, 900); /* 900ms — elegan */
  });
});

/* ========================
   3. CAROUSEL INFINITE LOOP
   Duplikasi card agar track
   bisa loop tanpa patah
======================== */
(function () {
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  /* Clone semua card asli dan append */
  const originals = Array.from(track.children);
  originals.forEach(function (card) {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  /* ========================
     CENTER CARD DETECTION
     Card terdekat dari tengah
     viewport dapat class is-center
  ======================== */
  function updateCenterCard() {
    const cards  = track.querySelectorAll('.carousel-card');
    const center = window.innerWidth / 2;
    let closest  = null;
    let minDist  = Infinity;

    cards.forEach(function (card) {
      const rect     = card.getBoundingClientRect();
      const cardMid  = rect.left + rect.width / 2;
      const dist     = Math.abs(cardMid - center);
      if (dist < minDist) { minDist = dist; closest = card; }
    });

    cards.forEach(function (c) { c.classList.remove('is-center'); });
    if (closest) closest.classList.add('is-center');
  }

  /* Loop setiap frame */
  (function loop() {
    updateCenterCard();
    requestAnimationFrame(loop);
  })();
})();

/* ========================
   4. FADE-IN ON SCROLL
   IntersectionObserver untuk:
   - .projects-right  (dari kanan)
   - .about-left      (dari kiri)
   - .about-right     (dari kanan, delay)
======================== */
(function () {
  const targets = document.querySelectorAll(
    '.projects-right, .about-left, .about-right'
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        /* Delay kecil agar animasi terasa lebih intentional */
        setTimeout(function () {
          entry.target.classList.add('is-visible');
        }, 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  targets.forEach(function (el) { observer.observe(el); });
})();