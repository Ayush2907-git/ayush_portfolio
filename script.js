/* ============================================================
   AYUSH PORTFOLIO — JAVASCRIPT
   Handles particles, typing effect, scroll animations,
   navbar, hamburger menu, form validation, and counters.
   ============================================================ */

// ==================== PRELOADER ====================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  // Small delay so the animation is visible
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 800);

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Start counter animation for hero stats
  initCounters();
});

// ==================== PARTICLE BACKGROUND ====================
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height, particles, mouse;

  // Mouse tracking for interactive particles
  mouse = { x: null, y: null, radius: 120 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Resize canvas to fill window
  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  // Particle class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      // Color: mix of indigo, violet, cyan
      const colors = [
        '99, 102, 241',  // indigo
        '139, 92, 246',  // violet
        '168, 85, 247',  // purple
        '6, 182, 212',   // cyan
      ];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Mouse repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 1.5;
          this.y += (dy / dist) * force * 1.5;
        }
      }

      // Wrap around edges
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
      if (this.y < -10) this.y = height + 10;
      if (this.y > height + 10) this.y = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  function createParticles() {
    const count = Math.min(Math.floor((width * height) / 12000), 150);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  // Draw connections between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const opacity = (1 - dist / 120) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    drawConnections();
    requestAnimationFrame(animate);
  }

  // Init
  resize();
  createParticles();
  animate();

  // Debounced resize handler
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resize();
      createParticles();
    }, 200);
  });
})();

// ==================== CURSOR GLOW (desktop only) ====================
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.innerWidth < 768) return;

  let glowX = 0, glowY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener('mousemove', (e) => {
    glowX = e.clientX;
    glowY = e.clientY;
    glow.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  // Smooth follow with lerp
  function updateGlow() {
    currentX += (glowX - currentX) * 0.08;
    currentY += (glowY - currentY) * 0.08;
    glow.style.left = currentX + 'px';
    glow.style.top = currentY + 'px';
    requestAnimationFrame(updateGlow);
  }

  updateGlow();
})();

// ==================== TYPING EFFECT ====================
(function initTypingEffect() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const strings = [
    'Full-Stack Developer',
    'AI Enthusiast',
    'UI/UX Designer',
    'Open Source Contributor',
    'Problem Solver',
  ];

  let stringIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const current = strings[stringIndex];

    if (!isDeleting) {
      // Typing forward
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        // Pause at end of word
        typingSpeed = 2000;
        isDeleting = true;
      } else {
        typingSpeed = 80 + Math.random() * 40;
      }
    } else {
      // Deleting
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        typingSpeed = 400;
      } else {
        typingSpeed = 40;
      }
    }

    setTimeout(type, typingSpeed);
  }

  // Start after preloader
  setTimeout(type, 1200);
})();

// ==================== NAVBAR SCROLL BEHAVIOR ====================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  // Add scrolled class on scroll
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Highlight active section link
  function highlightActiveLink() {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavScroll();
    highlightActiveLink();
  });

  // Smooth scroll for nav links
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
      // Close mobile menu if open
      closeMobileMenu();
    });
  });
})();

// ==================== HAMBURGER MENU ====================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

function closeMobileMenu() {
  hamburger.classList.remove('active');
  navLinksContainer.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
});

// ==================== SCROLL ANIMATIONS (Intersection Observer) ====================
(function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger the animations slightly
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
})();

// ==================== COUNTER ANIMATION ====================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-target'));
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

// ==================== CONTACT FORM VALIDATION ====================
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const subjectInput = document.getElementById('formSubject');
  const messageInput = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  // Validation helpers
  function showError(inputEl, errorEl, message) {
    inputEl.parentElement.classList.add('error');
    document.getElementById(errorEl).textContent = message;
  }

  function clearError(inputEl, errorEl) {
    inputEl.parentElement.classList.remove('error');
    document.getElementById(errorEl).textContent = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Real-time validation on blur
  nameInput.addEventListener('blur', () => {
    if (!nameInput.value.trim()) {
      showError(nameInput, 'nameError', 'Name is required');
    } else if (nameInput.value.trim().length < 2) {
      showError(nameInput, 'nameError', 'Name must be at least 2 characters');
    } else {
      clearError(nameInput, 'nameError');
    }
  });

  emailInput.addEventListener('blur', () => {
    if (!emailInput.value.trim()) {
      showError(emailInput, 'emailError', 'Email is required');
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'emailError', 'Please enter a valid email');
    } else {
      clearError(emailInput, 'emailError');
    }
  });

  subjectInput.addEventListener('blur', () => {
    if (!subjectInput.value.trim()) {
      showError(subjectInput, 'subjectError', 'Subject is required');
    } else {
      clearError(subjectInput, 'subjectError');
    }
  });

  messageInput.addEventListener('blur', () => {
    if (!messageInput.value.trim()) {
      showError(messageInput, 'messageError', 'Message is required');
    } else if (messageInput.value.trim().length < 10) {
      showError(messageInput, 'messageError', 'Message must be at least 10 characters');
    } else {
      clearError(messageInput, 'messageError');
    }
  });

  // Clear errors on input
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      const errorId = input.id.replace('form', '').toLowerCase() + 'Error';
      clearError(input, errorId);
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showError(nameInput, 'nameError', nameInput.value.trim() ? 'Name must be at least 2 characters' : 'Name is required');
      isValid = false;
    }

    // Validate email
    if (!emailInput.value.trim()) {
      showError(emailInput, 'emailError', 'Email is required');
      isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'emailError', 'Please enter a valid email');
      isValid = false;
    }

    // Validate subject
    if (!subjectInput.value.trim()) {
      showError(subjectInput, 'subjectError', 'Subject is required');
      isValid = false;
    }

    // Validate message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showError(messageInput, 'messageError', messageInput.value.trim() ? 'Message must be at least 10 characters' : 'Message is required');
      isValid = false;
    }

    if (!isValid) return;

    // Simulate sending (since there's no backend)
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="btn-spinner"></span> Sending...';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i data-lucide="send" class="btn-icon"></i> Send Message';
      successMsg.classList.remove('hidden');

      // Re-init icons for the new button content
      if (window.lucide) lucide.createIcons();

      // Hide success message after 5 seconds
      setTimeout(() => {
        successMsg.classList.add('hidden');
      }, 5000);
    }, 1500);
  });
})();

// ==================== SCROLL TO TOP BUTTON ====================
(function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ==================== FOOTER YEAR ====================
(function setFooterYear() {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

// ==================== SMOOTH SCROLL FOR ALL ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
