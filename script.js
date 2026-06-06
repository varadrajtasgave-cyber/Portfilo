document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     THEME TOGGLE SYSTEM
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Set default theme from localStorage or system preferences
  const currentTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let targetTheme = (theme === 'dark') ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
  });


  /* ==========================================================================
     MOBILE HAMBURGER MENU
     ========================================================================== */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  };

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });


  /* ==========================================================================
     SCROLL EFFECTS (HEADER SCROLL, BACK-TO-TOP, NAV LINK HIGHLIGHT)
     ========================================================================== */
  const header = document.querySelector('header');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header styling on scroll
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollPos > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }

    // Active Section Link Highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // offset for nav header
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Back to Top functionality
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* ==========================================================================
     AUTO-TYPING TITLE ANIMATION
     ========================================================================== */
  const typeTextSpan = document.querySelector('.typed-text');
  const cursorSpan = document.querySelector('.typing-cursor');

  const textArray = [
    "Diploma Computer Engineering Student",
    "Aspiring Software Developer"
  ];
  
  const typingDelay = 80;
  const erasingDelay = 40;
  const newTextDelay = 2000; // Delay between word change
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
      typeTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
      typeTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      cursorSpan.classList.remove("typing");
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingDelay + 500);
    }
  }

  // Initial typing trigger
  if (textArray.length) {
    setTimeout(type, newTextDelay - 1000);
  }


  /* ==========================================================================
     SCROLL REVEAL INTERSECTION OBSERVER
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* ==========================================================================
     SKILLS PROGRESS BAR INTERSECTION OBSERVER
     ========================================================================== */
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.skill-progress-fill');

  const skillsObserverOptions = {
    threshold: 0.2
  };

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressFills.forEach(fill => {
          const targetWidth = fill.getAttribute('data-progress') + '%';
          fill.style.width = targetWidth;
        });
        observer.unobserve(entry.target);
      }
    });
  }, skillsObserverOptions);

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }


  /* ==========================================================================
     CERTIFICATE LIGHTBOX / DETAIL MODAL
     ========================================================================== */
  const certButtons = document.querySelectorAll('.cert-btn');
  const modal = document.getElementById('cert-modal');
  const modalClose = document.querySelector('.modal-close');
  
  const mTitle = document.getElementById('m-title');
  const mOrg = document.getElementById('m-org');
  const mDate = document.getElementById('m-date');
  const mCredential = document.getElementById('m-credential');
  const mTopic = document.getElementById('m-topic');

  certButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const card = btn.closest('.certificate-card');
      const title = card.querySelector('h3').textContent;
      const org = card.querySelector('.cert-org').textContent;
      const date = card.querySelector('.cert-date').textContent;
      const credential = card.getAttribute('data-credential') || 'N/A-102938';
      const topic = card.getAttribute('data-topic') || 'Software Engineering Foundations';

      // Load modal fields
      mTitle.textContent = title;
      mOrg.textContent = org;
      mDate.textContent = date;
      mCredential.textContent = credential;
      mTopic.textContent = topic;

      // Show modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Disable scroll under modal
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable scroll
  };

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });


  /* ==========================================================================
     CONTACT FORM VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let hasError = false;
      
      const nameInput = document.getElementById('formName');
      const emailInput = document.getElementById('formEmail');
      const subjectInput = document.getElementById('formSubject');
      const messageInput = document.getElementById('formMessage');

      const inputs = [nameInput, emailInput, subjectInput, messageInput];

      // Reset styles and errors
      inputs.forEach(input => {
        const group = input.closest('.form-group');
        group.classList.remove('has-error');
      });
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Check empty validations
      inputs.forEach(input => {
        if (!input.value.trim()) {
          const group = input.closest('.form-group');
          group.classList.add('has-error');
          hasError = true;
        }
      });

      // Email Format check
      if (emailInput.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          const group = emailInput.closest('.form-group');
          group.classList.add('has-error');
          hasError = true;
        }
      }

      if (hasError) {
        formStatus.classList.add('error');
        formStatus.textContent = 'Please correct the highlighted fields before submitting.';
        return;
      }

      // Success feedback (Simulated response)
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        formStatus.classList.add('success');
        formStatus.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully.`;
        
        // Reset form
        contactForm.reset();
      }, 1500);

    });
  }

});
