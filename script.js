// ========================================
// Navigation
// ========================================
const navbar = document.getElementById("navbar");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// Sticky navbar on scroll
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.style.background = "rgba(10, 11, 15, 0.95)";
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
  } else {
    navbar.style.background = "rgba(10, 11, 15, 0.8)";
    navbar.style.boxShadow = "none";
  }

  lastScroll = currentScroll;
});

// Mobile menu toggle
mobileMenuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Animate hamburger icon
  const spans = mobileMenuToggle.querySelectorAll("span");
  if (navMenu.classList.contains("active")) {
    spans[0].style.transform = "rotate(45deg) translate(6px, 6px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    const spans = mobileMenuToggle.querySelectorAll("span");
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  });
});

// ========================================
// Active link on scroll
// ========================================
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  const scrollPosition = window.scrollY + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// ========================================
// Smooth scroll
// ========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ========================================
// Intersection Observer for animations
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";

      // Animate skill bars
      if (entry.target.classList.contains("skill-item")) {
        const progressBar = entry.target.querySelector(".skill-progress");
        if (progressBar) {
          const width = progressBar.style.width;
          progressBar.style.width = "0";
          setTimeout(() => {
            progressBar.style.width = width;
          }, 100);
        }
      }

      // Animate stats
      if (entry.target.classList.contains("stat-item")) {
        const statNumber = entry.target.querySelector(".stat-number");
        if (statNumber && !statNumber.classList.contains("animated")) {
          statNumber.classList.add("animated");
          const text = statNumber.textContent;
          if (!isNaN(text)) {
            animateNumber(statNumber, parseInt(text));
          }
        }
      }
    }
  });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll(
  ".project-card, .skill-item, .stat-item, .contact-card, .about-text"
);
animateElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ========================================
// Number animation for stats
// ========================================
function animateNumber(element, target) {
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current) + "+";
    }
  }, 30);
}

// ========================================
// Contact form handling
// ========================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  // Here you would normally send the data to a server
  // For now, we'll show a success message

  // Create success notification
  showNotification(
    "Mensagem enviada com sucesso! Em breve entrarei em contato.",
    "success"
  );

  // Reset form
  contactForm.reset();
});

// ========================================
// Notification system
// ========================================
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 1.5rem 2rem;
        background: ${
          type === "success"
            ? "linear-gradient(135deg, #10b981, #059669)"
            : "linear-gradient(135deg, #ef4444, #dc2626)"
        };
        color: white;
        border-radius: 1rem;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
    `;

  notification.textContent = message;
  document.body.appendChild(notification);

  // Add animation keyframes if not already present
  if (!document.getElementById("notification-styles")) {
    const style = document.createElement("style");
    style.id = "notification-styles";
    style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Remove notification after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.4s ease";
    setTimeout(() => {
      notification.remove();
    }, 400);
  }, 5000);
}

// ========================================
// Typing effect for hero subtitle (optional)
// ========================================
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// ========================================
// Parallax effect for gradient orbs
// ========================================
window.addEventListener("mousemove", (e) => {
  const orbs = document.querySelectorAll(".gradient-orb");
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  orbs.forEach((orb, index) => {
    const speed = (index + 1) * 20;
    const x = mouseX * speed;
    const y = mouseY * speed;

    orb.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ========================================
// Cursor effect (optional premium feature)
// ========================================
const cursor = document.createElement("div");
cursor.className = "custom-cursor";
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(138, 103, 255, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: all 0.1s ease;
    display: none;
`;

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.display = "block";
  cursor.style.left = e.clientX - 10 + "px";
  cursor.style.top = e.clientY - 10 + "px";
});

// Make cursor bigger on hover over clickable elements
const clickableElements = document.querySelectorAll("a, button, .btn");
clickableElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.width = "40px";
    cursor.style.height = "40px";
    cursor.style.borderColor = "rgba(138, 103, 255, 1)";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.width = "20px";
    cursor.style.height = "20px";
    cursor.style.borderColor = "rgba(138, 103, 255, 0.5)";
  });
});

// ========================================
// Loading animation (optional)
// ========================================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// ========================================
// Console Easter Egg
// ========================================
console.log(
  "%c👋 Olá, desenvolvedor curioso!",
  "font-size: 20px; color: #8a67ff; font-weight: bold;"
);
console.log(
  "%c💼 Gostou do meu portfólio?",
  "font-size: 14px; color: #b794f6;"
);
console.log(
  "%c📧 Entre em contato: rafael@example.com",
  "font-size: 14px; color: #60a5fa;"
);
console.log(
  "%c🔒 Sempre deixo easter eggs para quem procura!",
  "font-size: 12px; color: #10b981;"
);
