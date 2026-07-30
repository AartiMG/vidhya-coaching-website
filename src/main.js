import { siteData } from './data/siteData.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNav();
  initDynamicContactLinks();
  renderAboutSection();
  renderCoursesSection();
  renderWhyChooseUsSection();
  renderFacultySection();
  renderResultsSection();
  renderTestimonialsSection();
  renderFacilitiesSection();
  renderContactSection();
  renderFooterSection();
  initMainFormValidation();
  initModalFormValidation();
  initModalHandler();
});

/* ==========================================================================
   1. HEADER & NAVIGATION
   ========================================================================== */
function initHeaderAndNav() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinksContainer = document.getElementById('nav-links-list');

  // Populate navigation links dynamically from siteData
  if (navLinksContainer) {
    navLinksContainer.innerHTML = siteData.navLinks.map(link => `
      <li>
        <a href="${link.href}" class="nav-link">${link.label}</a>
      </li>
    `).join('');
  }

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link highlight with scroll spy
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 110;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });

  // Helper to open/close mobile nav drawer safely
  function closeMobileNav() {
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
      if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>`;
      }
    }
  }

  function openMobileNav() {
    navMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileToggle.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`;
    }
  }

  // Mobile drawer toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close menu when a nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close menu when Escape key is pressed
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileNav();
      }
    });
  }
}

/* ==========================================================================
   2. DYNAMIC CONTACT LINKS (WhatsApp, Phone, Email)
   ========================================================================== */
function initDynamicContactLinks() {
  const contact = siteData.institute.contact;
  const encodedMsg = encodeURIComponent(contact.whatsappDefaultMessage);
  const whatsappUrl = `https://wa.me/${contact.rawWhatsapp}?text=${encodedMsg}`;
  const phoneUrl = `tel:${contact.rawPhone}`;
  const emailUrl = `mailto:${contact.email}`;

  // Update WhatsApp links
  const whatsappContactLink = document.getElementById('whatsapp-contact-link');
  if (whatsappContactLink) whatsappContactLink.href = whatsappUrl;

  const floatWhatsappLink = document.getElementById('float-whatsapp-link');
  if (floatWhatsappLink) floatWhatsappLink.href = whatsappUrl;

  // Update Call links
  const floatCallLink = document.getElementById('float-call-link');
  if (floatCallLink) floatCallLink.href = phoneUrl;

  const stickyBarCallLink = document.getElementById('sticky-bar-call-link');
  if (stickyBarCallLink) stickyBarCallLink.href = phoneUrl;

  // Update Footer info links
  const footerPhoneLink = document.getElementById('footer-phone-link');
  if (footerPhoneLink) {
    footerPhoneLink.href = phoneUrl;
    footerPhoneLink.textContent = contact.phone;
  }

  const footerEmailLink = document.getElementById('footer-email-link');
  if (footerEmailLink) {
    footerEmailLink.href = emailUrl;
    footerEmailLink.textContent = contact.email;
  }

  const footerAddressText = document.getElementById('footer-address-text');
  if (footerAddressText) {
    footerAddressText.textContent = contact.address;
  }
}

/* ==========================================================================
   3. ABOUT SECTION
   ========================================================================== */
function renderAboutSection() {
  const container = document.getElementById('about-highlights-grid');
  if (!container) return;

  const getIconSvg = (icon) => {
    switch (icon) {
      case 'graduation-cap':
        return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`;
      case 'book-open':
        return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`;
      case 'clipboard-check':
        return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`;
      default:
        return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`;
    }
  };

  container.innerHTML = siteData.aboutHighlights.map(item => `
    <div class="about-card">
      <div class="card-icon-wrap">
        ${getIconSvg(item.icon)}
      </div>
      <h3 class="about-card-title">${item.title}</h3>
      <p class="about-card-desc">${item.description}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   4. COURSES SECTION
   ========================================================================== */
function renderCoursesSection() {
  const container = document.getElementById('courses-grid');
  if (!container) return;

  container.innerHTML = siteData.courses.map(course => `
    <div class="course-card">
      <div class="course-header">
        <span class="course-badge">${course.badge}</span>
        <div class="course-category">${course.category}</div>
        <h3 class="course-title">${course.title}</h3>
        <div class="target-students">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span>Target: ${course.targetStudents}</span>
        </div>
      </div>
      <div class="course-body">
        <p class="course-desc">${course.description}</p>
        <ul class="features-list">
          ${course.features.map(feat => `
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
              <span>${feat}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      <div class="course-footer">
        <button type="button" class="btn btn-primary btn-block open-modal-btn" data-course="${course.title}" aria-label="Enquire about ${course.title}">Enquire Now</button>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   5. WHY CHOOSE US SECTION
   ========================================================================== */
function renderWhyChooseUsSection() {
  const container = document.getElementById('why-choose-grid');
  if (!container) return;

  container.innerHTML = siteData.whyChooseUs.map(item => `
    <div class="why-card">
      <div class="why-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </div>
      <div class="why-content">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   6. FACULTY SECTION
   ========================================================================== */
function renderFacultySection() {
  const container = document.getElementById('faculty-grid');
  if (!container) return;

  container.innerHTML = siteData.faculty.map(member => `
    <div class="faculty-card">
      <div class="faculty-photo-wrap">
        <img src="${member.photo}" alt="${member.name} - ${member.subject} Educator" loading="lazy" width="300" height="240">
      </div>
      <div class="faculty-info">
        <div class="faculty-subject">${member.subject}</div>
        <h3 class="faculty-name">${member.name}</h3>
        <div class="faculty-qual">${member.qualification}</div>
        <span class="faculty-exp">${member.experience}</span>
        <p class="faculty-bio">${member.bio}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   7. RESULTS SECTION
   ========================================================================== */
function renderResultsSection() {
  const container = document.getElementById('results-grid');
  if (!container) return;

  container.innerHTML = siteData.results.map(res => `
    <div class="result-card">
      <div class="result-photo">
        <img src="${res.photo}" alt="Student Topper ${res.studentName}" loading="lazy" width="90" height="90">
      </div>
      <h3 class="result-name">${res.studentName}</h3>
      <div class="result-exam">${res.exam}</div>
      <div class="result-rank-badge">${res.scoreRank}</div>
      <p class="result-desc">${res.description}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   8. TESTIMONIALS SLIDER
   ========================================================================== */
function renderTestimonialsSection() {
  const container = document.getElementById('testimonial-track');
  const dotsContainer = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');

  if (!container || !dotsContainer) return;

  let currentIndex = 0;

  // Render slides
  container.innerHTML = siteData.testimonials.map((t, idx) => `
    <div class="testimonial-slide" style="transform: translateX(-${idx * 100}%);" role="tabpanel" aria-roledescription="slide" aria-label="${idx + 1} of ${siteData.testimonials.length}">
      <div class="quote-icon" aria-hidden="true">“</div>
      <div class="testimonial-stars" aria-label="${t.rating} out of 5 stars">
        ${Array(t.rating).fill('★').join(' ')}
      </div>
      <p class="testimonial-quote">"${t.quote}"</p>
      <div class="author-name">${t.author}</div>
      <div class="author-role">${t.role}</div>
    </div>
  `).join('');

  // Render dots
  dotsContainer.innerHTML = siteData.testimonials.map((_, idx) => `
    <button type="button" class="dot ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Go to slide ${idx + 1}" role="tab" aria-selected="${idx === 0}"></button>
  `).join('');

  const slides = container.querySelectorAll('.testimonial-slide');
  const dots = dotsContainer.querySelectorAll('.dot');

  function goToSlide(index) {
    currentIndex = index;
    slides.forEach((slide) => {
      slide.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
    dots.forEach((dot, i) => {
      const isActive = i === currentIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const newIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      goToSlide(newIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const newIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      goToSlide(newIndex);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index);
      goToSlide(idx);
    });
  });
}

/* ==========================================================================
   9. FACILITIES SECTION
   ========================================================================== */
function renderFacilitiesSection() {
  const container = document.getElementById('facilities-grid');
  if (!container) return;

  container.innerHTML = siteData.facilities.map(fac => `
    <div class="facility-card">
      <div class="facility-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 4h4" /></svg>
      </div>
      <div class="facility-info">
        <h3>${fac.title}</h3>
        <p>${fac.description}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   10. CONTACT SECTION & MAP
   ========================================================================== */
function renderContactSection() {
  const infoContainer = document.getElementById('contact-info-list');
  const mapContainer = document.getElementById('google-map-iframe');

  if (infoContainer) {
    infoContainer.innerHTML = `
      <div class="contact-item">
        <div class="contact-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </div>
        <div class="contact-details">
          <h4>Institute Address</h4>
          <p>${siteData.institute.contact.address}</p>
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
        </div>
        <div class="contact-details">
          <h4>Phone Number</h4>
          <p><a href="tel:${siteData.institute.contact.rawPhone}">${siteData.institute.contact.phone}</a></p>
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
        </div>
        <div class="contact-details">
          <h4>Email Address</h4>
          <p><a href="mailto:${siteData.institute.contact.email}">${siteData.institute.contact.email}</a></p>
        </div>
      </div>
      <div class="contact-item">
        <div class="contact-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <div class="contact-details">
          <h4>Working Hours</h4>
          <p>${siteData.institute.contact.workingHours}</p>
        </div>
      </div>
    `;
  }

  if (mapContainer) {
    mapContainer.src = siteData.institute.contact.mapEmbedUrl;
  }
}

function renderFooterSection() {
  const yearSpan = document.getElementById('footer-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   11. FORM VALIDATION HELPERS
   ========================================================================== */
function validateIndianMobile(value) {
  const clean = value.trim().replace(/\D/g, '');
  const indianMobileRegex = /^[6-9]\d{9}$/;
  return {
    isValid: indianMobileRegex.test(clean),
    clean: clean
  };
}

function showFieldError(inputElement, errorSpanId, message) {
  inputElement.classList.add('error');
  inputElement.setAttribute('aria-invalid', 'true');
  const errorSpan = document.getElementById(errorSpanId) || inputElement.parentElement.querySelector('.error-message');
  if (errorSpan) {
    errorSpan.textContent = message;
  }
}

function clearFieldError(inputElement, errorSpanId) {
  inputElement.classList.remove('error');
  inputElement.removeAttribute('aria-invalid');
  const errorSpan = document.getElementById(errorSpanId) || inputElement.parentElement.querySelector('.error-message');
  if (errorSpan) {
    errorSpan.textContent = '';
  }
}

/* Main Enquiry Form Validation */
function initMainFormValidation() {
  const form = document.getElementById('enquiry-form');
  const successBanner = document.getElementById('form-success-banner');

  if (!form) return;

  const nameInput = document.getElementById('student-name');
  const mobileInput = document.getElementById('mobile-number');
  const emailInput = document.getElementById('email-address');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Student Name
    if (!nameInput.value.trim()) {
      showFieldError(nameInput, 'student-name-error', 'Student Name is required');
      isValid = false;
    } else {
      clearFieldError(nameInput, 'student-name-error');
    }

    // Validate Mobile Number
    const mobileRes = validateIndianMobile(mobileInput.value);
    if (!mobileInput.value.trim()) {
      showFieldError(mobileInput, 'mobile-number-error', 'Mobile number is required');
      isValid = false;
    } else if (!mobileRes.isValid) {
      showFieldError(mobileInput, 'mobile-number-error', 'Enter valid 10-digit Indian mobile number (starts 6-9)');
      isValid = false;
    } else {
      clearFieldError(mobileInput, 'mobile-number-error');
    }

    // Validate optional Email
    if (emailInput.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showFieldError(emailInput, 'email-address-error', 'Enter a valid email address');
        isValid = false;
      } else {
        clearFieldError(emailInput, 'email-address-error');
      }
    } else {
      clearFieldError(emailInput, 'email-address-error');
    }

    if (isValid) {
      const formData = new FormData(form);
      const dataObj = Object.fromEntries(formData.entries());
      console.log('Main Enquiry Form Payload Submitted:', dataObj);

      form.reset();
      if (successBanner) {
        successBanner.classList.add('active');
        setTimeout(() => {
          successBanner.classList.remove('active');
        }, 8000);
      }
    }
  });
}

/* Modal Enquiry Form Validation */
function initModalFormValidation() {
  const modalForm = document.getElementById('modal-enquiry-form');
  const modalSuccessBanner = document.getElementById('modal-success-banner');

  if (!modalForm) return;

  const modalNameInput = document.getElementById('modal-student-name');
  const modalMobileInput = document.getElementById('modal-mobile');

  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate Name
    if (!modalNameInput.value.trim()) {
      showFieldError(modalNameInput, 'modal-student-name-error', 'Student Name is required');
      isValid = false;
    } else {
      clearFieldError(modalNameInput, 'modal-student-name-error');
    }

    // Validate Mobile
    const mobileRes = validateIndianMobile(modalMobileInput.value);
    if (!modalMobileInput.value.trim()) {
      showFieldError(modalMobileInput, 'modal-mobile-error', 'Mobile number is required');
      isValid = false;
    } else if (!mobileRes.isValid) {
      showFieldError(modalMobileInput, 'modal-mobile-error', 'Enter valid 10-digit Indian phone number (starts 6-9)');
      isValid = false;
    } else {
      clearFieldError(modalMobileInput, 'modal-mobile-error');
    }

    if (isValid) {
      const formData = new FormData(modalForm);
      const dataObj = Object.fromEntries(formData.entries());
      console.log('Modal Enquiry Form Payload Submitted:', dataObj);

      modalForm.reset();
      if (modalSuccessBanner) {
        modalSuccessBanner.classList.add('active');
        setTimeout(() => {
          modalSuccessBanner.classList.remove('active');
          const modalBackdrop = document.getElementById('enquiry-modal-backdrop');
          if (modalBackdrop) closeModal(modalBackdrop);
        }, 3000);
      }
    }
  });
}

/* ==========================================================================
   12. MODAL DIALOG HANDLER & ACCESSIBILITY
   ========================================================================== */
let lastFocusedElement = null;

function openModal(modalBackdrop) {
  lastFocusedElement = document.activeElement;
  modalBackdrop.classList.add('active');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  const firstInput = modalBackdrop.querySelector('input, select, button');
  if (firstInput) {
    setTimeout(() => firstInput.focus(), 100);
  }
}

function closeModal(modalBackdrop) {
  modalBackdrop.classList.remove('active');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  const modalSuccessBanner = document.getElementById('modal-success-banner');
  if (modalSuccessBanner) modalSuccessBanner.classList.remove('active');

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function initModalHandler() {
  const modalBackdrop = document.getElementById('enquiry-modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!modalBackdrop) return;

  // Global delegation for opening modal
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-modal-btn');
    if (btn) {
      const courseName = btn.dataset.course;
      if (courseName) {
        const preferredSelect = document.getElementById('modal-preferred-course');
        if (preferredSelect) {
          preferredSelect.value = courseName;
        }
      }
      openModal(modalBackdrop);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      closeModal(modalBackdrop);
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal(modalBackdrop);
    }
  });

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
      closeModal(modalBackdrop);
    }
  });
}
