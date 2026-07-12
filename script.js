/**
 * Muscle Paradise Gym Interactive Logic
 * Handles: mobile menu, scroll reveal animations, active navigation indicator,
 * gallery lightbox, and form submissions.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Header & Scroll Top Effect
  // ==========================================
  const header = document.querySelector('.header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check


  // ==========================================
  // 2. Mobile Drawer Navigation
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const openDrawer = () => {
    mobileDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevents background scroll
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  mobileMenuBtn.addEventListener('click', openDrawer);
  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerOverlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });


  // ==========================================
  // 3. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once animated, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
      root: null, // viewport
      threshold: 0.1, // 10% visibility triggers it
      rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before coming into full view
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('visible'));
  }


  // ==========================================
  // 4. Active Navigation State on Scroll
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  const activeLinkObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const activeLinkObserver = new IntersectionObserver(activeLinkObserverCallback, {
      root: null,
      threshold: 0.4, // trigger when 40% of the section is visible
      rootMargin: '-80px 0px -40% 0px' // adjust for header height
    });

    sections.forEach(section => {
      activeLinkObserver.observe(section);
    });
  } else {
    // Simple fallback window scroll listener
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }


  // ==========================================
  // 5. Gallery Lightbox Zoom
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('.gallery-caption').textContent;
      
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption;
      
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  };

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  
  // Close lightbox on click outside the image
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });


  // ==========================================
  // 6. Enquiry Form Submission & Interaction
  // ==========================================
  const form = document.getElementById('enquiry-form');
  const submitBtn = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success-msg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation indicator
      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const goal = document.getElementById('form-goal').value;
      const message = document.getElementById('form-message').value.trim();

      if (!name || !phone) {
        alert('Please fill in all required fields.');
        return;
      }

      // Visual feedback: Disable button, change text, show spinner concept
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';

      // Simulate API Call / AJAX process
      setTimeout(() => {
        // Hide button, show success block
        submitBtn.style.display = 'none';
        successMsg.style.display = 'flex';
        
        // Output confirmation to console for developer checking
        console.log('Enquiry received:', { name, phone, goal, message });

        // Auto-redirect or reset form options could go here
        // Reset form inputs
        form.reset();
        
        // Allow the user to submit again after a delay
        setTimeout(() => {
          successMsg.style.display = 'none';
          submitBtn.style.display = 'inline-flex';
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;
        }, 8000);

      }, 1500); // 1.5s simulated loading delay
    });
  }

});
