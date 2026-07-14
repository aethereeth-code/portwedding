// ======================================
// SCROLL REVEAL
// ======================================

const revealElements = document.querySelectorAll(
".contact-hero,.contact-info,.contact-form,.map,.contact-cta,footer"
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


// ======================================
// RIPPLE BUTTON
// ======================================

const buttons = document.querySelectorAll(
".contact-form button,.contact-cta a"
);

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(
            this.clientWidth,
            this.clientHeight
        );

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


// ======================================
// CONTACT FORM
// ======================================

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});