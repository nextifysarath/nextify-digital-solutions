// =============================================
// NEXTIFY DIGITAL SOLUTIONS - Main JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollAnimations();
  initCounterAnimation();
  initParticles();
  initFAQ();
  initContactForm();
  setActiveNavLink();
});

// ========== NAVBAR SCROLL EFFECT ==========
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check initial position
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.fade-in-up, .scale-in, .slide-in-left, .slide-in-right, .stagger-children'
  );
  
  animatedElements.forEach(el => observer.observe(el));
}

// ========== COUNTER ANIMATION ==========
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        const suffix = entry.target.dataset.suffix || '';
        animateCounter(entry.target, target, suffix);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counters.forEach(el => observer.observe(el));
}

function animateCounter(element, target, suffix = '', duration = 2000) {
  const start = 0;
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easedProgress * target);
    
    element.textContent = current + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + suffix;
    }
  }

  requestAnimationFrame(updateCounter);
}

// ========== PARTICLE SYSTEM ==========
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;

  // Only show particles on larger screens
  if (window.innerWidth < 768) return;

  const count = 25;
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 4 + 1.5;
    const xPos = Math.random() * 100;
    const delay = Math.random() * 20;
    const duration = Math.random() * 18 + 12;
    const opacity = Math.random() * 0.25 + 0.08;
    const drift = (Math.random() - 0.5) * 80;
    const isOrange = Math.random() > 0.4;
    const color = isOrange 
      ? `rgba(255, 107, 53, ${opacity})`
      : `rgba(0, 78, 137, ${opacity * 1.5})`;

    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      left: ${xPos}%;
      bottom: -10px;
      animation: float-up ${duration}s linear ${delay}s infinite;
      filter: blur(${size > 3 ? 1 : 0}px);
      pointer-events: none;
    `;

    container.appendChild(particle);
  }

  // Add custom keyframe for varied drift
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes float-up {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      8% { opacity: 1; }
      92% { opacity: 1; }
      100% { transform: translateY(-100vh) translateX(${(Math.random()-0.5)*60}px); opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);
}

// ========== FAQ ACCORDION ==========
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all FAQs
      faqItems.forEach(faq => faq.classList.remove('active'));
      
      // Toggle clicked
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ========== CONTACT FORM ==========
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(\+91)?[6-9]\d{9}$/;

  function validateField(input) {
    const value = input.value.trim();
    const formGroup = input.closest('.form-group');
    if (!formGroup) return true;
    
    const errorMsg = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error');
    if (errorMsg) errorMsg.textContent = '';

    // Required check
    if (input.hasAttribute('required') && !value) {
      formGroup.classList.add('error');
      if (errorMsg) errorMsg.textContent = 'This field is required';
      return false;
    }

    // Email validation
    if (input.type === 'email' && value && !emailRegex.test(value)) {
      formGroup.classList.add('error');
      if (errorMsg) errorMsg.textContent = 'Please enter a valid email address';
      return false;
    }

    // Phone validation
    if (input.type === 'tel' && value && !phoneRegex.test(value.replace(/\s/g, ''))) {
      formGroup.classList.add('error');
      if (errorMsg) errorMsg.textContent = 'Please enter a valid phone number';
      return false;
    }

    // Select validation
    if (input.tagName === 'SELECT' && input.hasAttribute('required') && !value) {
      formGroup.classList.add('error');
      if (errorMsg) errorMsg.textContent = 'Please select an option';
      return false;
    }

    return true;
  }

  // Real-time validation on blur
  form.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.form-group')?.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // Form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all required fields
    let isValid = true;
    form.querySelectorAll('input[required], select[required], textarea[required]').forEach(input => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    // Checkbox validation
    const checkbox = form.querySelector('input[type="checkbox"][required]');
    if (checkbox && !checkbox.checked) {
      isValid = false;
      const formGroup = checkbox.closest('.form-checkbox');
      if (formGroup) formGroup.style.color = 'var(--error)';
    }

    if (!isValid) return;

    // Show loading
    const submitBtn = form.querySelector('.btn-submit');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    if (btnText) btnText.style.display = 'none';
    if (btnLoader) btnLoader.style.display = 'flex';
    submitBtn.disabled = true;

    // Simulate submission (replace with actual API endpoint)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success
      showFormSuccess(form);
      form.reset();

    } catch (error) {
      alert('Something went wrong. Please try again or contact us directly.');
    } finally {
      if (btnText) btnText.style.display = 'flex';
      if (btnLoader) btnLoader.style.display = 'none';
      submitBtn.disabled = false;
    }
  });
}

function showFormSuccess(form) {
  const successMsg = document.createElement('div');
  successMsg.className = 'form-success-message';
  successMsg.innerHTML = `
    <div style="text-align:center; padding:40px 20px;">
      <div style="font-size:60px; margin-bottom:16px;">✅</div>
      <h3 style="font-size:24px; margin-bottom:12px; color:var(--brand-success);">Thank You!</h3>
      <p style="color:var(--text-secondary); font-size:16px;">
        We've received your enquiry. Our team will contact you within 24 hours.
      </p>
    </div>
  `;
  
  form.style.display = 'none';
  form.parentNode.insertBefore(successMsg, form.nextSibling);
  
  setTimeout(() => {
    successMsg.remove();
    form.style.display = '';
  }, 5000);
}

// ========== ACTIVE NAV LINK ==========
function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    if (currentPath === '/' || currentPath === '/index.html') {
      if (href === 'index.html' || href === '/' || href === './') {
        link.classList.add('active');
      }
    } else if (href && currentPath.includes(href.replace('.html', ''))) {
      link.classList.add('active');
    }
  });
}
