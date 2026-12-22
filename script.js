
// Portfolio Website JavaScript

// Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill all the fields.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you, " + name + "! Your form was validated successfully.";

    contactForm.reset();
});


// Automatic Current Year
const footer = document.querySelector("footer");

footer.innerHTML =
    "© " + new Date().getFullYear() +
    " Your Name. All Rights Reserved.";


// Navigation Highlighting
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});
