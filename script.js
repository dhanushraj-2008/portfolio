// Dhanush portfolio interactions — written in beginner-friendly vanilla JavaScript.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Light / dark theme. The selected theme stays active while this page is open.
  themeToggle.addEventListener("click", () => {
    const darkMode = document.documentElement.getAttribute("data-theme") !== "dark";
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    themeToggle.textContent = darkMode ? "☀" : "☾";
    themeToggle.setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
  });

  // Reveal elements as they enter the screen.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

  // Highlight the navigation link for the section currently in view.
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  // Small typing animation in the hero heading.
  const typedText = document.getElementById("typedText");
  const phrases = ["Future builder.", "Curious learner.", "Problem solver."];
  let phraseIndex = 0;
  let letterIndex = phrases[0].length;
  let deleting = true;
  function typeWords() {
    const phrase = phrases[phraseIndex];
    if (deleting) {
      letterIndex--;
      typedText.textContent = phrase.slice(0, letterIndex);
      if (letterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      letterIndex++;
      typedText.textContent = nextPhrase.slice(0, letterIndex);
      if (letterIndex >= nextPhrase.length) {
        deleting = true;
        setTimeout(typeWords, 1300);
        return;
      }
    }
    setTimeout(typeWords, deleting ? 55 : 85);
  }
  setTimeout(typeWords, 1500);

  // Back-to-top button appears after scrolling.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 450);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate placeholder preview modal.
  const modal = document.getElementById("certificateModal");
  const modalText = document.getElementById("modalText");
  document.querySelectorAll(".certificate-card").forEach(card => {
    card.addEventListener("click", () => {
      modalText.textContent = card.dataset.cert;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modal.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // Project cards have a small keyboard-accessible focus interaction.
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.classList.toggle("selected");
      }
    });
    card.addEventListener("click", () => card.classList.toggle("selected"));
  });

  // Front-end validation only. This form does NOT send data to a server.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      feedback.textContent = "Please enter your name (at least 2 characters).";
      return;
    }
    if (!emailPattern.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      return;
    }
    if (subject.length === 0 || message.length < 10) {
      feedback.textContent = "Add a subject and a message of at least 10 characters.";
      return;
    }
    feedback.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
    contactForm.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
