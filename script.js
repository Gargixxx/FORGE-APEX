// ======================== CONFIGURATION ===========================
const WHATSAPP_NUMBER = "919211969089";
const PHONE_NUMBER = "919211969089";
const GOOGLE_FORM_LINK = "https://forms.gle/Qad4AU8fG1SAdTUY7";

// ======================== CORE FUNCTIONS ===========================

function openWhatsApp() {
  let number = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  if (number && number !== "918888888888") {
    window.open(`https://wa.me/${number}?text=Hello%20FORGE%20APEX%20%F0%9F%94%A5%2C%20I%20want%20to%20book%20my%20session%21`, "_blank");
  } else {
    alert("⚡ WhatsApp configured. Please update WHATSAPP_NUMBER with actual number. (Demo mode: +918888888888)");
    window.open(`https://wa.me/918888888888?text=I'm%20ready%20to%20forge%20greatness!`, "_blank");
  }
}

function makePhoneCall() {
  let phone = PHONE_NUMBER.replace(/[^0-9+]/g, '');
  if (phone && phone !== "+919876543210") {
    window.location.href = `tel:${phone}`;
  } else {
    alert("📞 Call us directly: +91 98765 43210 (demo mode). Update PHONE_NUMBER to enable live call).");
    window.location.href = `tel:+919876543210`;
  }
}

function openGoogleForm(prefillData = "") {
  if (GOOGLE_FORM_LINK && GOOGLE_FORM_LINK !== "GOOGLE_FORM_LINK_HERE") {
    window.open(GOOGLE_FORM_LINK, "_blank");
  } else {
    alert("📋 Demo: Your inquiry would be sent to our booking system. For production, set GOOGLE_FORM_LINK.");
    console.log("Lead captured (simulated): ", prefillData);
  }
}

function scrollToBookingForm() {
  const bookingSection = document.getElementById('booking');
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function sendEmailInquiry() {
  window.location.href = "mailto:bookings@forgeapex.com?subject=Elite%20Membership%20Inquiry&body=Hi%20FORGE%20team%2C%20I'd%20like%20to%20book%20a%20session.";
}

function createRipple(event, element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;
  ripple.style.position = 'absolute';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.borderRadius = '50%';
  ripple.style.backgroundColor = 'rgba(255,255,255,0.6)';
  ripple.style.transform = 'scale(0)';
  ripple.style.animation = 'rippleAnim 0.6s linear';
  ripple.style.pointerEvents = 'none';
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// ======================== FORM HANDLERS ===========================

function handleBookingSubmit(event) {
  // Netlify handles the submission
  alert("🔥 Booking submitted successfully!");
}

function handleFreeTrialSubmit(event) {
  // Netlify handles the submission
  alert("⚡ Free trial request submitted!");
}

// ======================== COUNTER ANIMATION ===========================

function startCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText;
      const increment = target / 80;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

// ======================== SCROLL REVEAL ===========================

function setupScrollReveal() {
  const faders = document.querySelectorAll('.fade-up');
  const appearOptions = { threshold: 0.2 };
  
  const appearOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, appearOptions);
  
  faders.forEach(f => appearOnScroll.observe(f));
}

// ======================== NAVBAR SHRINK ===========================

function setupNavbarShrink() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ======================== TESTIMONIAL SLIDER ===========================

function setupTestimonialSlider() {
  const slider = document.getElementById('testimonialSlider');
  const leftArrow = document.getElementById('slideLeft');
  const rightArrow = document.getElementById('slideRight');
  
  if (slider && leftArrow && rightArrow) {
    leftArrow.addEventListener('click', () => {
      slider.scrollBy({ left: -350, behavior: 'smooth' });
    });
    
    rightArrow.addEventListener('click', () => {
      slider.scrollBy({ left: 350, behavior: 'smooth' });
    });
    
    let autoSlide = setInterval(() => {
      if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        slider.scrollBy({ left: 350, behavior: 'smooth' });
      }
    }, 5000);
    
    slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    slider.addEventListener('mouseleave', () => {
      autoSlide = setInterval(() => {
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
          slider.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          slider.scrollBy({ left: 350, behavior: 'smooth' });
        }
      }, 5000);
    });
  }
}

// ======================== MOBILE RESPONSIVE ===========================

function setupMobilePadding() {
  const adjustBodyPadding = () => {
    if (window.innerWidth <= 768) {
      document.body.style.paddingBottom = '70px';
    } else {
      document.body.style.paddingBottom = '0px';
    }
  };
  adjustBodyPadding();
  window.addEventListener('resize', adjustBodyPadding);
}

// ======================== SMOOTH SCROLL FOR NAV LINKS ===========================

function setupSmoothScroll() {
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ======================== BUTTON RIPPLE EFFECTS ===========================

function setupRippleEffects() {
  const allButtons = document.querySelectorAll('.btn-primary, .contact-icon, .floating-wa, .floating-call, .sticky-btn');
  allButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      createRipple(e, btn);
    });
  });
}

// ======================== INITIALIZE ALL EVENT LISTENERS ===========================

function initializeEventListeners() {
  // Hero button
  document.getElementById('heroBookBtn').addEventListener('click', scrollToBookingForm);
  
  // Contact section buttons
  document.getElementById('contactWhatsApp').addEventListener('click', openWhatsApp);
  document.getElementById('contactCall').addEventListener('click', makePhoneCall);
  document.getElementById('contactEmail').addEventListener('click', sendEmailInquiry);
  document.getElementById('contactBook').addEventListener('click', scrollToBookingForm);
  
  // Floating buttons
  document.getElementById('floatingWhatsAppBtn').addEventListener('click', openWhatsApp);
  document.getElementById('floatingCallBtn').addEventListener('click', makePhoneCall);
  
  // Mobile sticky bar buttons
  document.getElementById('mobileWhatsApp').addEventListener('click', openWhatsApp);
  document.getElementById('mobileCall').addEventListener('click', makePhoneCall);
  document.getElementById('mobileBook').addEventListener('click', scrollToBookingForm);
  
  
}


// ======================== INTERSECTION OBSERVER FOR COUNTERS ===========================

function setupCounterObserver() {
  const statsSection = document.querySelector('.stats-container');
  let counted = false;
  
  const observerCount = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !counted) {
      startCounters();
      counted = true;
      observerCount.disconnect();
    }
  }, { threshold: 0.5 });
  
  if (statsSection) observerCount.observe(statsSection);
}

// ======================== DOM CONTENT LOADED ===========================

document.addEventListener('DOMContentLoaded', () => {
  setupNavbarShrink();
  setupScrollReveal();
  setupTestimonialSlider();
  setupMobilePadding();
  setupSmoothScroll();
  setupRippleEffects();
  initializeEventListeners();
  setupCounterObserver();
  
  // Add ripple animation keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(6); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  console.log("FORGE APEX — Fully functional lead generation system active.");
});
