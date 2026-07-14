// ===============================
// FILTER BUTTON
// ===============================

const filterButtons = document.querySelectorAll(".filter button");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".filter .active")
.classList.remove("active");

button.classList.add("active");

});

});


// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(
".portfolio-hero,.gallery .item,.featured-video,.portfolio-cta"
);

const reveal = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

revealItems.forEach(item=>{

item.classList.add("hidden");

reveal.observe(item);

});


// ===============================
// LIGHTBOX
// ===============================

const galleryItems = document.querySelectorAll(".gallery .item");

const lightbox = document.createElement("div");

lightbox.className="lightbox";

lightbox.innerHTML=`
<img src="">
`;

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector("img");

galleryItems.forEach(item=>{

item.addEventListener("click",()=>{

const img=item.querySelector("img");

lightbox.classList.add("active");

lightboxImg.src=img.src;

});

});

lightbox.addEventListener("click",()=>{

lightbox.classList.remove("active");

});


// ===============================
// PLAY BUTTON
// ===============================

const playBtn=document.querySelector(".video-card i");

if(playBtn){

playBtn.addEventListener("click",()=>{

alert("Embed video Youtube/Vimeo di sini.");

});

}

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