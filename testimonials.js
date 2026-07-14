// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(
".testimonials-hero,.stat-box,.testimonial-card,.testimonial-cta"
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

revealItems.forEach(item=>{

    item.classList.add("hidden");

    observer.observe(item);

});


// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".stat-box h2");

const speed = 200;

counters.forEach(counter=>{

    const updateCounter = ()=>{

        const targetText = counter.innerText;

        const target = parseFloat(targetText.replace(/[^0-9.]/g,""));

        const current = +counter.getAttribute("data-count") || 0;

        const increment = target / speed;

        if(current < target){

            const next = current + increment;

            counter.setAttribute("data-count", next);

            if(targetText.includes("+")){

                counter.innerText = Math.ceil(next) + "+";

            }

            else if(targetText.includes("★")){

                counter.innerText = next.toFixed(1) + "★";

            }

            else{

                counter.innerText = Math.ceil(next);

            }

            requestAnimationFrame(updateCounter);

        }

        else{

            counter.innerText = targetText;

        }

    }

    updateCounter();

});


// ===============================
// CARD HOVER EFFECT
// ===============================

const cards = document.querySelectorAll(".testimonial-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});


// ===============================
// BUTTON RIPPLE
// ===============================

const buttons=document.querySelectorAll(".testimonial-cta a");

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