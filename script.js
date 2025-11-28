// script.js

function toggleMenu() {
  const dropdown = document.getElementById('dropdown-menu');

  // only toggle on mobile widths
  if (window.innerWidth > 768) {
    return;
  }

  const isOpen = getComputedStyle(dropdown).display === 'block';
  dropdown.style.display = isOpen ? 'none' : 'block';
  dropdown.setAttribute('aria-hidden', String(isOpen));
}

// optional: close dropdown when switching to desktop size
window.addEventListener('resize', () => {
  const dropdown = document.getElementById('dropdown-menu');
  if (!dropdown) return;
  if (window.innerWidth > 768) {
    dropdown.style.display = 'none';
    dropdown.setAttribute('aria-hidden', 'true');
  }
});

// optional: close dropdown when clicking outside it (nice UX)
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('dropdown-menu');
  const menuBtn = document.querySelector('.menu-icon');
  if (!dropdown || !menuBtn) return;

  // if click is on menu button, let toggleMenu handle it
  if (menuBtn.contains(e.target)) return;

  // if click is outside dropdown, close it
  if (!dropdown.contains(e.target)) {
    dropdown.style.display = 'none';
    dropdown.setAttribute('aria-hidden', 'true');
  }
});

// Auto slider (fade) — fits current markup
(function () {
  const slides = document.querySelectorAll('.hero-slider .slide');
  if (!slides || slides.length === 0) return;

  let current = 0;
  const total = slides.length;
  const intervalMs = 3500; // change if you want slower/faster

  // utility to show slide i
  function showSlide(i) {
    slides.forEach((s, idx) => {
      if (idx === i) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  }

  // start with first visible
  showSlide(current);

  // automatic rotation
  let timer = setInterval(() => {
    current = (current + 1) % total;
    showSlide(current);
  }, intervalMs);

  // pause on hover (optional nice UX)
  const slider = document.querySelector('.hero-slider');
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', () => {
    timer = setInterval(() => {
      current = (current + 1) % total;
      showSlide(current);
    }, intervalMs);
  });

  // handle resize: if you want to enforce closing mobile dropdown (keeps previous logic)
  window.addEventListener('resize', () => {
    const dropdown = document.getElementById('dropdown-menu');
    if (dropdown && window.innerWidth > 768) {
      dropdown.style.display = 'none';
      dropdown.setAttribute('aria-hidden', 'true');
    }
  });
})();

/* ============ Manuscripts mobile center detector ============ */
(function () {
  const track = document.getElementById('manuscriptsTrack');
  if (!track) return;

  let cards = Array.from(track.querySelectorAll('.manuscript-card'));

  // Utility: mark nearest-to-center card
  function markCenter() {
    const trackRect = track.getBoundingClientRect();
    const centerX = trackRect.left + trackRect.width / 2;

    let minDist = Infinity;
    let nearest = null;

    cards.forEach(card => {
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const dist = Math.abs(centerX - cardCenter);
      if (dist < minDist) { minDist = dist; nearest = card; }
    });

    // update classes
    cards.forEach(c => c.classList.remove('center'));
    if (nearest) nearest.classList.add('center');
  }

  // only apply marking on mobile width
  function onResizeOrScroll() {
    if (window.innerWidth <= 899) {
      markCenter();
    } else {
      // remove any mobile-specific classes on desktop
      cards.forEach(c => c.classList.remove('center'));
    }
  }

  // initial mark
  onResizeOrScroll();

  // debounce helper
  function debounce(fn, wait = 80) {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, wait);
    };
  }

  // mark on scroll and resize
  track.addEventListener('scroll', debounce(markCenter, 70), { passive: true });
  window.addEventListener('resize', debounce(onResizeOrScroll, 120));

  // click center on tap: smooth scroll to the clicked card (mobile)
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (window.innerWidth <= 899) {
        // smooth center the clicked card
        const rect = card.getBoundingClientRect();
        const trackRect = track.getBoundingClientRect();
        const offset = (rect.left + rect.width / 2) - (trackRect.left + trackRect.width / 2);
        track.scrollBy({ left: offset, behavior: 'smooth' });
      }
    });
  });

  // initial center after small timeout so layout stabilizes
  setTimeout(() => { markCenter(); }, 120);
})();

document.querySelectorAll('.archive-container .img').forEach(img => {
    img.addEventListener('click', () => {
        window.open(img.src, "_blank");
    });
});
