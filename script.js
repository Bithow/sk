// Initialize AOS
AOS.init({ duration: 800, once: false, mirror: true });

// Create floating particles
function createParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  for (let i = 0; i < 35; i++) {
    let p = document.createElement('div');
    p.classList.add('particle');
    let size = Math.random() * 8 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = Math.random() * 10 + 5 + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    p.style.background = `radial-gradient(circle, #4caf80, #2196f3)`;
    container.appendChild(p);
  }
}
createParticles();

// Navbar scroll effect + scroll progress
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Scroll progress
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) progressBar.style.width = scrolled + '%';
  
  // Back to top button visibility
  const toTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    toTop.style.opacity = '1';
  } else {
    toTop.style.opacity = '0';
  }
});

// Mobile hamburger menu
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

if (menuIcon && navLinks) {
  menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Counter animation with Intersection Observer
const counters = document.querySelectorAll('.stat-number');
const observerStats = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let count = 0;
      const update = () => {
        if (count < target) {
          count += Math.ceil(target / 55);
          if (count > target) count = target;
          el.innerText = count;
          setTimeout(update, 20);
        } else {
          el.innerText = target;
        }
      };
      update();
      observerStats.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => observerStats.observe(c));

// Portfolio filtering and lightbox functionality
// Simple portfolio filtering - NO lazy loading
document.addEventListener('DOMContentLoaded', function() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const gridItems = document.querySelectorAll('.grid-item');
  
  // Filter functionality
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter items
      const category = btn.getAttribute('data-filter');
      gridItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});

// Function to filter portfolio items by category
function filterPortfolio(category) {
  if (!grid) return;
  
  const items = grid.querySelectorAll('.grid-item');
  
  items.forEach(item => {
    if (category === 'all' || item.getAttribute('data-category') === category) {
      item.style.display = 'block';
      // Add fade-in animation
      item.style.animation = 'fadeInUp 0.5s ease-out';
    } else {
      item.style.display = 'none';
    }
  });
}

// Lightbox functionality for all portfolio images
function setupLightbox() {
  const portfolioItems = document.querySelectorAll('.grid-item');
  
  portfolioItems.forEach(item => {
    // Remove any existing event listeners to avoid duplicates
    const newItem = item.cloneNode(true);
    item.parentNode.replaceChild(newItem, item);
    
    const img = newItem.querySelector('img');
    const title = newItem.querySelector('.overlay-port h4')?.innerText || 'Sports Photography';
    
    newItem.addEventListener('click', () => {
      const lightbox = document.createElement('div');
      lightbox.style.position = 'fixed';
      lightbox.style.top = '0';
      lightbox.style.left = '0';
      lightbox.style.width = '100%';
      lightbox.style.height = '100%';
      lightbox.style.background = 'rgba(0,0,0,0.95)';
      lightbox.style.display = 'flex';
      lightbox.style.flexDirection = 'column';
      lightbox.style.alignItems = 'center';
      lightbox.style.justifyContent = 'center';
      lightbox.style.zIndex = '2000';
      lightbox.style.cursor = 'pointer';
      lightbox.style.backdropFilter = 'blur(10px)';
      
      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.alt = title;
      bigImg.style.maxWidth = '90%';
      bigImg.style.maxHeight = '80%';
      bigImg.style.borderRadius = '24px';
      bigImg.style.boxShadow = '0 0 40px rgba(0,0,0,0.5)';
      bigImg.style.transition = 'transform 0.3s ease';
      
      const caption = document.createElement('p');
      caption.textContent = title;
      caption.style.color = '#fff';
      caption.style.marginTop = '1.5rem';
      caption.style.fontSize = '1.1rem';
      caption.style.fontFamily = "'Montserrat', sans-serif";
      caption.style.fontWeight = '500';
      caption.style.letterSpacing = '1px';
      
      lightbox.appendChild(bigImg);
      lightbox.appendChild(caption);
      
      lightbox.onclick = () => lightbox.remove();
      document.body.appendChild(lightbox);
    });
  });
}

// Initialize portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button state
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Filter portfolio items
    const category = btn.getAttribute('data-filter');
    filterPortfolio(category);
  });
});

// Setup lightbox after page load
if (grid) {
  // Wait for images to be ready
  setupLightbox();
}

// Testimonials auto slider
const testimonialsList = [
  { text: "Kiddo's energy is unmatched. He turned our match into a cinematic masterpiece.", name: "Coach James, City FC" },
  { text: "Incredible eye for the decisive moment. Our players felt like superstars.", name: "Pro Athlete, Sarah M." },
  { text: "Best football photographer we've worked with. Professional & creative.", name: "Club Director, London United" },
  { text: "The photos captured the raw emotion of our championship win. Simply stunning!", name: "Team Captain, Alex R." },
  { text: "His behind-the-scenes content elevated our social media presence tremendously.", name: "Marketing Director, Elite Sports" }
];

let tIndex = 0;
const sliderDiv = document.getElementById('testimonialSlider');

function updateTestimonial() {
  if (!sliderDiv) return;
  const t = testimonialsList[tIndex % testimonialsList.length];
  sliderDiv.innerHTML = `
    <div class="testimonial-card">
      <i class="fas fa-star" style="color:#ffd966;"></i>
      <i class="fas fa-star" style="color:#ffd966;"></i>
      <i class="fas fa-star" style="color:#ffd966;"></i>
      <i class="fas fa-star" style="color:#ffd966;"></i>
      <i class="fas fa-star" style="color:#ffd966;"></i>
      <p>"${t.text}"</p>
      <h4>— ${t.name}</h4>
    </div>
  `;
  tIndex++;
}

if (sliderDiv) {
  updateTestimonial();
  setInterval(updateTestimonial, 5000);
}

// Back to top button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Cursor glow effect (desktop only, disable on touch devices)
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const glow = document.getElementById('cursorGlow');

if (glow && !isTouchDevice) {
  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
  
  // Hide cursor glow when mouse leaves window
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
} else if (glow && isTouchDevice) {
  glow.style.display = 'none';
}

// Mouse parallax effect for hero background
const heroBg = document.querySelector('.hero-bg');
if (heroBg && !isTouchDevice) {
  document.addEventListener('mousemove', (e) => {
    let x = (e.clientX / window.innerWidth) * 20;
    let y = (e.clientY / window.innerHeight) * 15;
    heroBg.style.transform = `scale(1.05) translate(${x / 30}px, ${y / 30}px)`;
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu if open
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }
  });
});

// Lazy loading images observer
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
      imageObserver.unobserve(img);
    }
  });
}, {
  rootMargin: '50px 0px 50px 0px'
});

document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));

// Add animation on scroll for elements
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.stat-card, .service-card, .grid-item, .about-img, .about-text');
  
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
  });
};

// Run animation on load
animateOnScroll();

// Refresh lightbox setup when new content is added (for dynamic filtering)
// This ensures lightbox works after filter operations
const originalFilterPortfolio = filterPortfolio;
window.filterPortfolio = function(category) {
  originalFilterPortfolio(category);
  setTimeout(setupLightbox, 100);
};

// Handle window resize for responsive adjustments
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Re-adjust masonry grid if needed
    if (grid) {
      const items = grid.querySelectorAll('.grid-item');
      items.forEach(item => {
        item.style.animation = 'none';
        item.offsetHeight; // force reflow
        item.style.animation = 'fadeInUp 0.5s ease-out';
      });
    }
  }, 250);
});

// Add page load complete handler
window.addEventListener('load', () => {
  // Ensure all images are properly displayed
  if (grid) {
    const items = grid.querySelectorAll('.grid-item');
    items.forEach((item, index) => {
      item.style.animationDelay = `${index * 0.05}s`;
    });
  }
  
  // Add a small delay to ensure lightbox works
  setTimeout(setupLightbox, 500);
});

// Add keyboard support for lightbox (ESC to close)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const lightbox = document.querySelector('[style*="position: fixed"][style*="z-index: 2000"]');
    if (lightbox) {
      lightbox.remove();
    }
  }
});

// Prevent duplicate testimonial interval on page reload
if (window.testimonialInterval) {
  clearInterval(window.testimonialInterval);
}
window.testimonialInterval = setInterval(updateTestimonial, 5000);

// Export functions for debugging (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { filterPortfolio, setupLightbox };
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    
    // Simple validation
    if (!name || !email) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Show success message (you can replace with actual form submission)
    const submitBtn = this.querySelector('.btn-submit-contact');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    submitBtn.style.background = '#4caf50';
    
    // Reset form
    this.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.style.background = 'linear-gradient(95deg, #4caf50, #2196f3)';
    }, 3000);
  });
}

// Social Media Links Click Tracking (Optional)
const socialCards = document.querySelectorAll('.social-card, .contact-method');
socialCards.forEach(card => {
  card.addEventListener('click', function() {
    // You can add analytics tracking here
    console.log('Social link clicked:', this.href);
  });
});