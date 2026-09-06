// ===============================
// PREMIUM PORTFOLIO JAVASCRIPT
// Vishal Kotalwar Portfolio
// ===============================

// Navbar background on scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(5,8,22,0.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.35)";
    } else {
        header.style.background = "rgba(5,8,22,0.75)";
        header.style.boxShadow = "none";
    }
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".hero-text, .hero-card, .about-box, .skill, .project-card, .contact-item"
);

const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;

    revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;

        if (top < trigger) {
            el.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Active Navigation Link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Mobile Menu Toggle
const menuBtn = document.querySelector(".menu");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("mobile-nav");
});

// Close mobile menu after clicking a link
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("mobile-nav");
    });
});

// Typing Effect (Hero Subtitle)
const subtitle = document.querySelector(".hero h2");

const words = [
    "Embedded Systems Engineer",
    "IoT Developer",
    "Frontend Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    const currentWord = words[wordIndex];

    if (!deleting) {
        subtitle.textContent = currentWord.substring(0, charIndex++);
        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }
    } else {
        subtitle.textContent = currentWord.substring(0, charIndex--);
        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typingEffect, deleting ? 45 : 90);
}

typingEffect();