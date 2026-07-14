// ===============================
// NAVBAR SCROLL
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(255,255,255,.96)";
        navbar.style.boxShadow = "0 12px 30px rgba(0,0,0,.08)";
        navbar.style.height = "80px";

    } else {

        navbar.style.background = "rgba(255,255,255,.92)";
        navbar.style.boxShadow = "none";
        navbar.style.height = "90px";

    }

});


// ===============================
// COUNTER
// ===============================

const counters = document.querySelectorAll(".number");

const startCounter = (counter) => {

    const target = +counter.dataset.target;

    let current = 0;

    const speed = target / 100;

    const update = () => {

        current += speed;

        if (current < target) {

            counter.innerText = Math.ceil(current);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target + "+";

        }

    }

    update();

};


// ===============================
// INTERSECTION OBSERVER
// ===============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

if(entry.target.classList.contains("counter")){

document.querySelectorAll(".number").forEach(startCounter);

}

}

});

},{
threshold:.3
});


// ===============================
// REVEAL ELEMENT
// ===============================

const revealElements = document.querySelectorAll(

".story,.why,.counter,.cta,.card,.box,.section-title"

);

revealElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});


// ===============================
// CARD HOVER
// ===============================

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

card.style.background =

`radial-gradient(circle at ${x}px ${y}px,#fff,#fff7fb)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#fff";

});

});


// ===============================
// ACTIVE NAV
// ===============================

document.querySelectorAll(".nav-links a").forEach(link=>{

if(link.href===window.location.href){

link.classList.add("active");

}

});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = document.querySelector(".menu-btn i");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars","fa-xmark");
    } else {
        menuIcon.classList.replace("fa-xmark","fa-bars");
    }
});