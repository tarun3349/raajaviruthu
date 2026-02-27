// Navbar scroll effect + active link highlight
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a[href^="#"]');

window.addEventListener('scroll', () => {
  const offset = 80;

  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  const scrollPos = window.scrollY + offset;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const bottom = top + section.offsetHeight;

    if (scrollPos >= top && scrollPos < bottom) {
      const id = section.getAttribute('id');
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    navMobile.classList.toggle('open');
  });

  navMobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navMobile.classList.remove('open'));
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Menu filter
const filterButtons = document.querySelectorAll('#menuFilter .filter-btn');
const menuCards = document.querySelectorAll('#menuGrid .card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.cat || 'All';

    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    menuCards.forEach((card) => {
      const cardCat = card.getAttribute('data-cat');
      if (cat === 'All' || cardCat === cat) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Gallery lightbox
const galleryItems = document.querySelectorAll('#galleryGrid .gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

if (lightbox && lightboxImg && lightboxCaption) {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('figcaption');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightboxCaption.textContent = caption ? caption.textContent || '' : '';
      lightbox.classList.remove('hidden');
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.add('hidden');
  });
}

// Scroll-in animations (mobile-friendly: lower threshold, rootMargin for early trigger)
const animated = document.querySelectorAll('.animate-on-scroll');
if ('IntersectionObserver' in window) {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: isMobile ? 0.02 : 0.15,
      rootMargin: isMobile ? '0px 0px 80px 0px' : '0px 0px 0px 0px'
    }
  );

  animated.forEach((el) => observer.observe(el));
} else {
  animated.forEach((el) => el.classList.add('visible'));
}

// Footer year
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

