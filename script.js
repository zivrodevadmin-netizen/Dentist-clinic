// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navCta = document.getElementById('navCta');
const appointmentForm = document.getElementById('appointmentForm');
const toast = document.getElementById('toast');

// ===== Sticky Navbar =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ===== Mobile Menu Toggle =====
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
  navCta.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    navCta.classList.remove('active');
  });
});

// ===== Scroll Animations (Intersection Observer) =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animation for grid items
      const delay = entry.target.closest('.services-grid, .testimonials-grid, .about-features, .why-us-features')
        ? index * 100
        : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
  observer.observe(el);
});

// ===== Form Handling =====
appointmentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;

  // Basic validation
  if (!name || !phone || !service || !date) {
    showToast('❌ Please fill in all fields.', true);
    return;
  }

  // Phone validation (Indian format)
  const phoneRegex = /^(\+91)?[\s-]?[6-9]\d{4}[\s-]?\d{5}$/;
  if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
    showToast('❌ Please enter a valid Indian phone number.', true);
    return;
  }

  // Success
  showToast('✅ Appointment booked! We\'ll contact you shortly.');
  appointmentForm.reset();
});

// ===== Toast Notification =====
function showToast(message, isError = false) {
  toast.textContent = message;
  toast.style.background = isError ? '#e53e3e' : '#2A9D8F';
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== Set minimum date for appointment to today =====
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ===== Parallax-style subtle effect for hero =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrolled = window.pageYOffset;
    const heroHeight = hero.offsetHeight;
    if (scrolled < heroHeight) {
      const heroImage = hero.querySelector('.hero-image-wrapper');
      if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.05}px)`;
      }
    }
  }
});
