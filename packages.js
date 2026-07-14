// ===============================
// SCROLL REVEAL
// ===============================

const revealElements = document.querySelectorAll(
".packages-hero,.package-card,.addon,.packages-cta"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

revealElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});


// ===============================
// PACKAGE HOVER
// ===============================

const cards = document.querySelectorAll(".package-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

cards.forEach(c=>c.classList.remove("active-card"));

card.classList.add("active-card");

});

});


// ===============================
// BUTTON RIPPLE
// ===============================

const buttons = document.querySelectorAll(".package-card a,.packages-cta a");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

const radius=diameter/2;

circle.style.width=diameter+"px";
circle.style.height=diameter+"px";

circle.style.left=e.offsetX-radius+"px";
circle.style.top=e.offsetY-radius+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});