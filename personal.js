const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
  const isOpen = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
const profileImage = document.querySelector("#profile-image");
function updateProfileImage() {
  if (!profileImage) return;
  if (document.body.classList.contains("dark-mode")) {
    profileImage.src = "images/ph2.jpg";
  } else {
    profileImage.src = "images/ph1.jpg";
  }
}
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "Light Mode";
} else {
  themeToggle.textContent = "Dark Mode";
}
updateProfileImage();
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  const darkMode = document.body.classList.contains("dark-mode");
  if (darkMode) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "Dark Mode";
  }
  updateProfileImage();
});
const backToTop = document.querySelector("#back-to-top");
window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
const readMoreButtons = document.querySelectorAll(".read-more");
readMoreButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const journalCard = button.closest(".journal-card");
    journalCard.classList.toggle("expanded");
    const isExpanded = journalCard.classList.contains("expanded");
    if (isExpanded) {
      button.textContent = "Read Less";
    } else {
      button.textContent = "Read More";
    }
  });
});
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    if (name === "" || email === "" || message === "") {
      formStatus.textContent = "Please fill in all fields.";
      formStatus.className = "error";
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "error";
      return;
    }
    formStatus.textContent = "Your message is ready! Thank you.";
    formStatus.className = "success";

    contactForm.reset();
  });
}
const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", function () {
  let currentSection = "";
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 150) {
      currentSection = section.getAttribute("id");
    }
  });
  navigationLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});
const readingProgress = document.getElementById("reading-progress");
function updateReadingProgress() {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight;
  const windowHeight = window.innerHeight;
  const scrollableHeight = documentHeight - windowHeight;
  let progress = 0;
  if (scrollableHeight > 0) {
    progress = (scrollTop / scrollableHeight) * 100;
  }
  readingProgress.style.width = progress + "%";
}
window.addEventListener("scroll", updateReadingProgress);
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();
