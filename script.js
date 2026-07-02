// 1. Initialize EmailJS
emailjs.init({
  publicKey: "E0VEBD1Sfxj_rzEL_",
});

// 2. Navigation Active State
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// 3. Navbar Shadow on Scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("shadow");
    } else {
      navbar.classList.remove("shadow");
    }
  }
});

// 4. Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href === "#") return;

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// 5. Form Submission Handling (EmailJS)
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const sendBtn = document.getElementById("sendBtn");
    const successMsg = document.getElementById("success-message");

    if (sendBtn) {
      sendBtn.innerHTML = "Sending...";
      sendBtn.disabled = true;
    }

    if (successMsg) {
      successMsg.classList.add("d-none");
    }

    emailjs
      .sendForm(
        "service_2b49mj3",
        "template_9s4hb6d", // <-- CHANGE THIS VALUE TO YOUR ACTUAL COPIED TEMPLATE ID
        e.target,              
        "E0VEBD1Sfxj_rzEL_"    
      )
      .then(() => {
        if (successMsg) {
          successMsg.textContent = "Message sent successfully!";
          successMsg.classList.remove("d-none");
        } else {
          alert("Message sent successfully!");
        }

        form.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);

        alert(
          error.text ||
          error.message ||
          "Failed to send message. Please check the console."
        );
      })
      .finally(() => {
        if (sendBtn) {
          sendBtn.innerHTML = "Send Message";
          sendBtn.disabled = false;
        }
      });
  });
}

// 6. Dynamic Footer Year
const footerText = document.querySelector("footer p");

if (footerText) {
  footerText.innerHTML = `© ${new Date().getFullYear()} Midhunkrishnan M | Portfolio`;
}

// 7. Typing Effect
const texts = [
  "Full Stack Developer",
  "VMware Administrator",
  "System Engineer",
];

let count = 0;
let index = 0;
let isDeleting = false;

(function type() {
  const currentText = texts[count];

  index = isDeleting ? index - 1 : index + 1;

  const typingElement = document.getElementById("typing");

  if (typingElement) {
    typingElement.textContent = currentText.slice(0, index);
  }

  let typeSpeed = isDeleting ? 40 : 100;

  if (!isDeleting && index === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && index === 0) {
    isDeleting = false;
    count = (count + 1) % texts.length;
    typeSpeed = 300;
  }

  setTimeout(type, typeSpeed);
})();