/* ==========================================
   SAMEER ALI PORTFOLIO
   app.js
========================================== */

/*==============================
 Sticky Navbar
==============================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});


/*==============================
 Active Navigation
==============================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*==============================
 Scroll To Top Button
==============================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "scroll-top";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==============================
 Navbar Close on Click (Future Mobile Menu)
==============================*/

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        document.body.classList.remove("menu-open");

    });

});


/*==============================
 Console Message
==============================*/

console.log("%cPortfolio Developed by Sameer Ali 🚀",
"color:#3B82F6;font-size:18px;font-weight:bold;");

/*==============================
 Mobile Menu
==============================*/

const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navLinks");

function setMenu(open) {
    navList.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuToggle.querySelector("i").className = open ? "fas fa-xmark" : "fas fa-bars";
}

menuToggle.addEventListener("click", () => {
    setMenu(!navList.classList.contains("open"));
});

navList.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") setMenu(false);
});


/*==============================
 Contact Form (opens email app)
==============================*/

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", e => {

    e.preventDefault();

    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const subject = document.getElementById("cfSubject").value.trim();
    const message = document.getElementById("cfMessage").value.trim();

    const body = message + "\n\nFrom: " + name + " (" + email + ")";

    window.location.href =
        "mailto:thedigitalcreator825@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

});
