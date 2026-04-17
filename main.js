// Navigation Scroll Effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("bg-white/80", "backdrop-blur-md", "shadow-sm", "py-2");
    navbar.classList.remove("py-4");
  } else {
    navbar.classList.remove("bg-white/80", "backdrop-blur-md", "shadow-sm", "py-2");
    navbar.classList.add("py-4");
  }
});

// Mobile Drawer Toggle
const mobileBtn = document.getElementById("mobile-menu-btn");
const closeBtn = document.getElementById("close-drawer");
const drawer = document.getElementById("mobile-drawer");
const overlay = document.getElementById("drawer-overlay");
const drawerLinks = document.querySelectorAll(".drawer-link");

function toggleDrawer() {
  const isOpen = drawer.style.right === "0px";
  if (isOpen) {
    drawer.style.right = "-100%";
    overlay.classList.add("opacity-0", "pointer-events-none");
  } else {
    drawer.style.right = "0px";
    overlay.classList.remove("opacity-0", "pointer-events-none");
  }
}

mobileBtn.addEventListener("click", toggleDrawer);
closeBtn.addEventListener("click", toggleDrawer);
overlay.addEventListener("click", toggleDrawer);
drawerLinks.forEach((link) => link.addEventListener("click", toggleDrawer));

function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((item) => {
    const windowHeight = window.innerHeight;
    const elementTop = item.getBoundingClientRect().top;
    const elementVisible = 150;
    if (elementTop < windowHeight - elementVisible && !item.classList.contains("active")) {
      if (typeof gsap !== "undefined") {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      }
      item.classList.add("active");
    }
  });
}

function initGsapAnimations() {
  if (typeof gsap === "undefined") return;

  gsap.from("#navbar", {
    y: -60,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  });

  gsap.from("#home .order-2", {
    opacity: 0,
    y: 40,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.2,
  });

  gsap.from("#home .order-1", {
    opacity: 0,
    x: 80,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.35,
  });

  gsap.from("#home .reveal", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    stagger: 0.12,
    delay: 0.4,
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", () => {
  reveal();
  initGsapAnimations();
});

// Form Submission (Demo)
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.");
  form.reset();
});
