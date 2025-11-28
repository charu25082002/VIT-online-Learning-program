// Initialize EmailJS
emailjs.init("Er9yRgJTw8qkC5HT8");

// WhatsApp number for application submissions
const WHATSAPP_NUMBER = "9043370533";

// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navButtons = document.querySelector(".nav-buttons");

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    navButtons.classList.toggle("active");
  });

  // Testimonial Slider
  const testimonials = document.querySelectorAll(".testimonial");
  const prevBtn = document.querySelector(".testimonial-prev");
  const nextBtn = document.querySelector(".testimonial-next");
  let currentTestimonial = 0;

  function showTestimonial(index) {
    testimonials.forEach((testimonial) => {
      testimonial.classList.remove("active");
    });

    testimonials[index].classList.add("active");
  }

  prevBtn.addEventListener("click", function () {
    currentTestimonial--;
    if (currentTestimonial < 0) {
      currentTestimonial = testimonials.length - 1;
    }
    showTestimonial(currentTestimonial);
  });

  nextBtn.addEventListener("click", function () {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) {
      currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
  });

  // Auto-rotate testimonials
  setInterval(function () {
    currentTestimonial++;
    if (currentTestimonial >= testimonials.length) {
      currentTestimonial = 0;
    }
    showTestimonial(currentTestimonial);
  }, 5000);

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      // Don't prevent default for modal openers
      if (!this.classList.contains("open-application-modal")) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });

          // Close mobile menu if open
          navLinks.classList.remove("active");
          navButtons.classList.remove("active");
        }
      }
    });
  });

  // Add scroll effect to navbar
  window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
      header.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    }
  });

  // Animation on scroll
  function animateOnScroll() {
    const elements = document.querySelectorAll(".program-card, .feature");

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  }

  // Set initial state for animation
  document.querySelectorAll(".program-card, .feature").forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s, transform 0.5s";
  });

  window.addEventListener("scroll", animateOnScroll);
  // Trigger once on load
  animateOnScroll();

  // Modal functionality
  const applicationModal = document.getElementById("applicationModal");
  const applicationForm = document.getElementById("applicationForm");
  const contactForm = document.getElementById("contactForm");
  const closeButtons = document.querySelectorAll(".close-btn");
  const openApplicationButtons = document.querySelectorAll(
    ".open-application-modal"
  );

  // Open application modal
  openApplicationButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      applicationModal.style.display = "block";
      document.body.style.overflow = "hidden";
    });
  });

  // Close modals
  closeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      applicationModal.style.display = "none";
      document.body.style.overflow = "auto";
    });
  });

  // Close modal when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === applicationModal) {
      applicationModal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });

  // Application form submission
  applicationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      program: document.getElementById("program").value,
      qualification: document.getElementById("qualification").value,
      experience: document.getElementById("experience").value,
      message: document.getElementById("message").value,
    };

    // Format message for WhatsApp
    const whatsappMessage =
      `New Application Received:\n\n` +
      `Name: ${formData.firstName} ${formData.lastName}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Program: ${formData.program}\n` +
      `Qualification: ${formData.qualification}\n` +
      `Experience: ${formData.experience} years\n` +
      `Message: ${formData.message}`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    // Show success message
    document.getElementById("applicationSuccess").style.display = "block";

    // Reset form
    applicationForm.reset();

    // Close modal after 3 seconds
    setTimeout(function () {
      applicationModal.style.display = "none";
      document.body.style.overflow = "auto";
      document.getElementById("applicationSuccess").style.display = "none";
    }, 3000);
  });

  // Contact form submission with EmailJS
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
      name: document.getElementById("contactName").value,
      email: document.getElementById("contactEmail").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("contactMessage").value,
    };

    // Send email using EmailJS
    emailjs.send("service_wk9gb4q", "template_uf9vwkj", formData).then(
      function (response) {
        console.log("SUCCESS!", response.status, response.text);
        // Show success message
        document.getElementById("contactFormSuccess").style.display = "block";
        // Reset form
        contactForm.reset();
        // Hide success message after 5 seconds
        setTimeout(function () {
          document.getElementById("contactFormSuccess").style.display = "none";
        }, 5000);
      },
      function (error) {
        console.log("FAILED...", error);
        // Show error message
        document.getElementById("contactFormError").style.display = "block";
        // Hide error message after 5 seconds
        setTimeout(function () {
          document.getElementById("contactFormError").style.display = "none";
        }, 5000);
      }
    );
  });
});
