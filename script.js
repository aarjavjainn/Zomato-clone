// Fade-in animation for header links
document.querySelectorAll("header ul li a").forEach((link, i) => {
  link.style.opacity = 0;
  setTimeout(() => {
    link.style.transition = "opacity 1s ease";
    link.style.opacity = 1;
  }, i * 200); // staggered effect
});

// Input search glow animation
const searchInput = document.querySelector("main input");
searchInput.addEventListener("focus", () => {
  searchInput.style.transition = "all 0.3s ease";
  searchInput.style.boxShadow = "0 0 15px #ff4d4d";
});
searchInput.addEventListener("blur", () => {
  searchInput.style.boxShadow = "none";
});

// Logo bounce animation on load
const logo = document.querySelector(".logo img");
window.addEventListener("load", () => {
  logo.style.transition = "transform 1s ease";
  logo.style.transform = "scale(1.2)";
  setTimeout(() => {
    logo.style.transform = "scale(1)";
  }, 1000);
});

// Typing effect for main tagline
const tagline = document.querySelector("main p");
const text = tagline.innerText;
tagline.innerText = "";
let i = 0;
// Fade-in animation for header links
document.querySelectorAll("header ul li a").forEach((link, i) => {
  link.style.opacity = 0;
  setTimeout(() => {
    link.style.transition = "opacity 1s ease";
    link.style.opacity = 1;
  }, i * 200); // staggered effect
});

// Input search glow animation
const searchInput = document.querySelector("main input");
searchInput.addEventListener("focus", () => {
  searchInput.style.transition = "all 0.3s ease";
  searchInput.style.boxShadow = "0 0 15px #ff4d4d";
});
searchInput.addEventListener("blur", () => {
  searchInput.style.boxShadow = "none";
});

// Logo bounce animation on load
const logo = document.querySelector(".logo img");
window.addEventListener("load", () => {
  logo.style.transition = "transform 1s ease";
  logo.style.transform = "scale(1.2)";
  setTimeout(() => {
    logo.style.transform = "scale(1)";
  }, 1000);
});

// Typing effect for main tagline (FIXED spaces issue)
const tagline = document.querySelector("main p");
// Use textContent instead of innerText to preserve spaces
const text = tagline.textContent;  
tagline.textContent = "";
let i = 0;

function typeEffect() {
  if (i < text.length) {
    tagline.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 50);
  }
}

window.addEventListener("load", typeEffect);

function typeEffect() {
  if (i < text.length) {
    tagline.innerText += text.charAt(i);
    i++;
    setTimeout(typeEffect, 50);
  }
}

window.addEventListener("load", typeEffect);
