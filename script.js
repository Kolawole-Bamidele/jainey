const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const closeBtn = document.querySelector('.close-btn');
const overlay = document.querySelector('.overlay');

// Open menu
hamburger.addEventListener('click', () => {
  mobileNav.classList.add('active');
  overlay.classList.add('active');
});

// Close menu with X
closeBtn.addEventListener('click', () => {
  mobileNav.classList.remove('active');
  overlay.classList.remove('active');
});

// Close menu when clicking a link
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
  });
});

// Close menu when clicking outside (overlay)
overlay.addEventListener('click', () => {
  mobileNav.classList.remove('active');
  overlay.classList.remove('active');
});


// Hero slider
const slides = document.querySelectorAll('.hero-slider .slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Auto change every 5s
setInterval(nextSlide, 5000);


// Portfolio Carousel
const track = document.querySelector('.portfolio-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let index = 0;
const items = document.querySelectorAll('.portfolio-item');
const itemWidth = items[0].offsetWidth + 20; // includes margin

nextBtn.addEventListener('click', () => {
  if (index < items.length - 1) {
    index++;
    track.style.transform = `translateX(-${index * itemWidth}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    track.style.transform = `translateX(-${index * itemWidth}px)`;
  }
});

window.addEventListener('resize', () => {
  track.style.transform = `translateX(-${index * (items[0].offsetWidth + 20)}px)`;
});



// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('bookingModal');
  if (!modal) return; // safety
  const modalContent = modal.querySelector('.modal-content');
  const closeBtn = modal.querySelector('.close-btn');
  const bookingForm = modal.querySelector('.booking-form');

  // Open modal: elements with class .book-now
  const openBtns = document.querySelectorAll('.book-now');
  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  function openModal() {
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scroll
    // focus first input for accessibility
    const firstInput = modal.querySelector('input, select, textarea, button');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Close on X
  closeBtn && closeBtn.addEventListener('click', closeModal);

  // Close when clicking outside modal content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') closeModal();
  });

  // Form submission (frontend simulation)
  bookingForm && bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = bookingForm.querySelector('.btn-submit');
    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    // simulate sending to server
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
      bookingForm.reset();
      closeModal();
      // show a simple success message (replace with nicer UI if you want)
      alert('Thanks! Your booking request has been sent.');
    }, 1100);
  });
});

